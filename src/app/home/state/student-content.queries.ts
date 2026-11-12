import { createSelector } from '@ngxs/store';
import { RouterStateModel, ROUTER_STATE_TOKEN } from '@ngxs/router-plugin';
import { STUDENT_CONTENT_STATE_TOKEN, StudentContentStateModel } from './student-content.state';
import { ContentNode } from '../models/content-node.model';

function activeTree(state: StudentContentStateModel | undefined): ContentNode[] {
  return state?.tree ?? [];
}

function nodeChildren(node: ContentNode | null | undefined): ContentNode[] {
  return (node as any)?.items ?? (node as any)?.children ?? [];
}

function nodeName(node: ContentNode | null | undefined): string {
  return (node as any)?.name ?? (node as any)?.title ?? '';
}

function nodeKey(node: ContentNode | null | undefined): string {
  return (node as any)?.key ?? (node as any)?.slug ?? '';
}

function findNodeByPath(tree: ContentNode[], slugs: string[]): ContentNode | null {
  let currentLevel = tree ?? [];
  let currentNode: ContentNode | null = null;

  for (const slug of slugs) {
    currentNode = currentLevel.find(node => node.slug === slug || nodeKey(node) === slug) ?? null;

    if (!currentNode) {
      return null;
    }

    currentLevel = nodeChildren(currentNode);
  }

  return currentNode;
}

function firstExerciseChild(node: ContentNode | null): ContentNode | undefined {
  return node?.type === 'path'
    ? nodeChildren(node).find(child => child.type === 'exercise')
    : undefined;
}

function backPathSlugs(tree: ContentNode[], slugs: string[]): string[] {
  const parent = slugs.slice(0, -1);

  // Paths that open an exercise automatically are not back destinations.
  while (parent.length > 1 && nodeKey(firstExerciseChild(findNodeByPath(tree, parent)))) {
    parent.pop();
  }

  return parent;
}

function findChildrenByPath(tree: ContentNode[], slugs: string[]): ContentNode[] {
  if (slugs.length === 0) {
    return (tree ?? []).filter(node => node.slug !== 'teststasjonen');
  }

  const node = findNodeByPath(tree ?? [], slugs);
  return nodeChildren(node);
}

function getUrl(router: RouterStateModel | undefined): string {
  return router?.state?.url?.split('?')[0].split('#')[0] ?? '';
}

function getExercisePathSlugs(router: RouterStateModel | undefined): string[] {
  const url = getUrl(router);

  if (!url.startsWith('/ovningar')) {
    return [];
  }

  return url
    .replace(/^\/ovningar\/?/, '')
    .split('/')
    .filter(Boolean);
}

function withoutFeedbackSegment(slugs: string[]): string[] {
  return slugs[slugs.length - 1] === 'slut'
    ? slugs.slice(0, -1)
    : slugs;
}

function isFeedbackPath(router: RouterStateModel | undefined): boolean {
  const slugs = getExercisePathSlugs(router);
  return slugs[slugs.length - 1] === 'slut';
}

function getLearnPathSlugs(router: RouterStateModel | undefined): string[] {
  const url = getUrl(router);

  if (!url.startsWith('/teststationen')) {
    return [];
  }

  const rest = url.replace(/^\/teststationen\/?/, '');
  return rest ? rest.split('/').filter(Boolean) : [];
}

function getPathSegments(router: RouterStateModel | undefined): string[] {
  const exercisePath = getExercisePathSlugs(router);
  return exercisePath.length > 0 ? exercisePath : getLearnPathSlugs(router);
}

function buildBreadcrumbNodes(tree: ContentNode[], slugs: string[]): any[] {
  const crumbs: any[] = [];
  let currentLevel = tree ?? [];
  const accumulatedSlugs: string[] = [];

  for (const slug of withoutFeedbackSegment(slugs)) {
    const node = currentLevel.find(item => item.slug === slug || nodeKey(item) === slug);

    if (!node) {
      break;
    }

    accumulatedSlugs.push(node.slug ?? nodeKey(node));

    crumbs.push({
      ...toCompatibleNode(node),
      url: `/ovningar/${accumulatedSlugs.join('/')}`,
      routerLink: `/ovningar/${accumulatedSlugs.join('/')}`,
    });

    currentLevel = nodeChildren(node);
  }

  return crumbs;
}

function subjectsFromState(state: StudentContentStateModel): ContentNode[] {
  return activeTree(state).filter(node => node.slug !== 'teststasjonen');
}

function selectedSubjectFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): ContentNode | null {
  const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

  if (slugs.length < 1) {
    return null;
  }

  return findNodeByPath(activeTree(state), [slugs[0]]);
}

function selectedAreaFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): ContentNode | null {
  const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

  if (slugs.length < 2) {
    return null;
  }

  return findNodeByPath(activeTree(state), slugs.slice(0, 2));
}

function selectedBlockFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): ContentNode | null {
  const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

  if (slugs.length < 3) {
    return null;
  }

  return findNodeByPath(activeTree(state), slugs.slice(0, 3));
}

function currentNodeFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): ContentNode | null {
  const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

  if (slugs.length === 0) {
    return null;
  }

  return findNodeByPath(activeTree(state), slugs);
}

function currentExerciseFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): any | null {
  if (isFeedbackPath(router)) {
    return null;
  }

  const slugs = getExercisePathSlugs(router);

  if (slugs.length < 1) {
    return null;
  }

  const node = findNodeByPath(activeTree(state), slugs);

  if (!node || node.type !== 'exercise') {
    return null;
  }

  return toExercise(node, slugs[slugs.length - 1]);
}

function toExercise(node: ContentNode, activeSlug?: string, orderIndex?: number): any {
  const key = nodeKey(node);
  const content = ((node as any).content ?? {}) as Record<string, unknown>;

  return {
    ...(node as any),
    ...content,

    key,
    slug: (node as any).slug ?? key,
    name: nodeName(node),

    content,
    type: 'exercise',

    isActive: activeSlug
      ? node.slug === activeSlug || key === activeSlug
      : (node as any).isActive ?? false,

    orderIndex,
  };
}

function toCompatibleNode(node: ContentNode): any {
  const children = nodeChildren(node).map(child => toCompatibleNode(child));

  const exercises = nodeChildren(node)
    .filter(child => child.type === 'exercise')
    .map((child, index) => toExercise(child, undefined, index));

  return {
    ...(node as any),
    key: nodeKey(node),
    slug: (node as any).slug ?? nodeKey(node),
    name: nodeName(node),
    items: children,

    // Old Punktraketten model aliases used by existing components/templates.
    levels: children,
    areas: children,
    blocks: children,
    children,
    exercises: (node as any).exercises ?? exercises
  };
}

function exercisesFromStateAndRouter(
  state: StudentContentStateModel,
  router: RouterStateModel | undefined
): any[] {
  const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

  const current = currentExerciseFromStateAndRouter(state, router);
  const parentPath = current ? slugs.slice(0, -1) : slugs;
  const currentSlug = slugs[slugs.length - 1];

  return findChildrenByPath(activeTree(state), parentPath)
    .filter(node => node.type === 'exercise')
    .map((node, index) => toExercise(node, currentSlug, index));
}


export class StudentContentQueries {

  static tree() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN],
      (state: StudentContentStateModel): any[] => activeTree(state).map(node => toCompatibleNode(node))
    );
  }

  static synced() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN],
      (state: StudentContentStateModel): boolean => state.synced
    );
  }

  static error() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN],
      (state: StudentContentStateModel): boolean => state.error
    );
  }

  static subjects() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN],
      (state: StudentContentStateModel): any[] => subjectsFromState(state).map(node => toCompatibleNode(node))
    );
  }

  static rootNodes() {
    return StudentContentQueries.subjects();
  }

  static areas() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any[] => {
        const subject = selectedSubjectFromStateAndRouter(state, router);
        return nodeChildren(subject).map(node => toCompatibleNode(node));
      }
    );
  }

  static blocks() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any[] => {
        const area = selectedAreaFromStateAndRouter(state, router);
        return nodeChildren(area).map(node => toCompatibleNode(node));
      }
    );
  }

  static exercises() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any[] => {
        return exercisesFromStateAndRouter(state, router);
      }
    );
  }

  static restartMissionUrl() {
    return StudentContentQueries.firstExerciseChildUrlForRoute(true);
  }

  static firstExerciseChildUrl() {
    return StudentContentQueries.firstExerciseChildUrlForRoute(false);
  }

  private static firstExerciseChildUrlForRoute(feedback: boolean) {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string | null => {
        if (isFeedbackPath(router) !== feedback) {
          return null;
        }

        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

        if (slugs.length === 0) {
          return null;
        }

        const node = findNodeByPath(activeTree(state), slugs);

        const exerciseKey = nodeKey(firstExerciseChild(node));
        return exerciseKey ? `/ovningar/${[...slugs, exerciseKey].join('/')}` : null;
      }
    );
  }

  static activePath() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (_state: StudentContentStateModel, router: RouterStateModel | undefined): string[] => {
        return withoutFeedbackSegment(getExercisePathSlugs(router));
      }
    );
  }

  static activeNode() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        const node = currentNodeFromStateAndRouter(state, router);
        return node ? toCompatibleNode(node) : null;
      }
    );
  }

  static currentItems() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any[] => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));
        return findChildrenByPath(activeTree(state), slugs)
          .filter(node => node.type === 'path')
          .map(node => toCompatibleNode(node));
      }
    );
  }

  static breadcrumbs() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any[] => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));
        return buildBreadcrumbNodes(activeTree(state), slugs);
      }
    );
  }

  static selectedSubject() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        const node = selectedSubjectFromStateAndRouter(state, router);
        return node ? toCompatibleNode(node) : null;
      }
    );
  }

  static selectedArea() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        const node = selectedAreaFromStateAndRouter(state, router);
        return node ? toCompatibleNode(node) : null;
      }
    );
  }

  static selectedBlock() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        const node = selectedBlockFromStateAndRouter(state, router);
        return node ? toCompatibleNode(node) : null;
      }
    );
  }

  static selectedExercise() {
    return StudentContentQueries.currentExercise();
  }

  static currentExercise() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        return currentExerciseFromStateAndRouter(state, router);
      }
    );
  }

  static nextExerciseSlug() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string | null => {
        if (isFeedbackPath(router)) {
          return null;
        }

        const slugs = getExercisePathSlugs(router);

        if (slugs.length === 0) {
          return null;
        }

        const parentPath = slugs.slice(0, -1);
        const currentSlug = slugs[slugs.length - 1];

        const siblings = findChildrenByPath(activeTree(state), parentPath)
          .filter(node => node.type === 'exercise');

        const currentIndex = siblings.findIndex(
          node => node.slug === currentSlug || nodeKey(node) === currentSlug
        );

        return currentIndex > -1 && currentIndex < siblings.length - 1
          ? nodeKey(siblings[currentIndex + 1])
          : null;
      }
    );
  }

  static currentSubjectName() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string => {
        return nodeName(selectedSubjectFromStateAndRouter(state, router));
      }
    );
  }

  static currentBlockName() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string => {
        const currentNode = currentNodeFromStateAndRouter(state, router);
        return nodeName(currentNode) || nodeName(selectedBlockFromStateAndRouter(state, router));
      }
    );
  }

  static currentNodeName() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

        if (slugs.length === 0) {
          return 'navigation.homeBase';
        }

        const node = findNodeByPath(activeTree(state), slugs);
        return node ? nodeName(node) : 'navigation.chooseContent';
      }
    );
  }

  static isFeedbackRoute() {
    return createSelector(
      [ROUTER_STATE_TOKEN],
      (router: RouterStateModel | undefined): boolean => {
        return isFeedbackPath(router);
      }
    );
  }

  static parentPathUrl() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): string => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));
        const parent = backPathSlugs(activeTree(state), slugs);

        return parent.length > 0
          ? `/ovningar/${parent.join('/')}`
          : '/';
      }
    );
  }

  static currentPathUrl() {
    return createSelector(
      [ROUTER_STATE_TOKEN],
      (router: RouterStateModel | undefined): string => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

        return slugs.length > 0
          ? `/ovningar/${slugs.join('/')}`
          : '/';
      }
    );
  }

  static activeNavLevel() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any => {
        const activeNode = currentNodeFromStateAndRouter(state, router);

        if (!activeNode) {
          return null;
        }

        if (activeNode.type === 'exercise') {
          return 'exercise';
        }

        return 'path';
      }
    );
  }

  static backText() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any => {
        const slugs = withoutFeedbackSegment(getExercisePathSlugs(router));

        if (slugs.length <= 1) {
          return {
            text: 'Tilbake',
            title: 'Tilbake',
            url: '/teststationen',
            routerLink: '/teststationen'
          };
        }

        const parentSlugs = backPathSlugs(activeTree(state), slugs);
        const parentNode = findNodeByPath(activeTree(state), parentSlugs);
        const url = `/ovningar/${parentSlugs.join('/')}`;

        return {
          text: nodeName(parentNode) || 'Tilbake',
          title: nodeName(parentNode) || 'Tilbake',
          url,
          routerLink: url
        };
      }
    );
  }

  static anyActivePath() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (_state: StudentContentStateModel, router: RouterStateModel | undefined): string[] => getPathSegments(router)
    );
  }

  static anyActiveNode() {
    return createSelector(
      [STUDENT_CONTENT_STATE_TOKEN, ROUTER_STATE_TOKEN],
      (state: StudentContentStateModel, router: RouterStateModel | undefined): any | null => {
        const slugs = getPathSegments(router);

        if (slugs.length === 0) {
          return null;
        }

        const tree = activeTree(state);

        const exerciseNode = findNodeByPath(tree, withoutFeedbackSegment(getExercisePathSlugs(router)));

        if (exerciseNode) {
          return toCompatibleNode(exerciseNode);
        }

        const testStation = tree.find(node => node.slug === 'teststasjonen');

        if (!testStation) {
          return null;
        }

        const node = findNodeByPath(nodeChildren(testStation), getLearnPathSlugs(router));
        return node ? toCompatibleNode(node) : null;
      }
    );
  }
}