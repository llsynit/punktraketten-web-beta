// Preserve the old Codelyzer host-metadata restriction during migration.
module.exports = {
  rules: {
    'no-host-metadata-property': {
      meta: {
        type: 'suggestion', schema: [],
        messages: { forbidden: 'Host metadata is disallowed by the existing project rules.' }
      },
      create(context) {
        const decorators = new Set();
        const namespaces = new Set();
        return {
          ImportDeclaration(node) {
            if (node.source.value !== '@angular/core') return;
            for (const specifier of node.specifiers) {
              if (specifier.type === 'ImportNamespaceSpecifier') namespaces.add(specifier.local.name);
              if (specifier.type === 'ImportSpecifier' &&
                  ['Component', 'Directive'].includes(specifier.imported.name)) {
                decorators.add(specifier.local.name);
              }
            }
          },
          Decorator(node) {
            const call = node.expression;
            if (call.type !== 'CallExpression') return;
            const callee = call.callee;
            const angular = (callee.type === 'Identifier' && decorators.has(callee.name)) ||
              (callee.type === 'MemberExpression' && !callee.computed &&
               callee.object.type === 'Identifier' && namespaces.has(callee.object.name) &&
               ['Component', 'Directive'].includes(callee.property.name));
            if (!angular || call.arguments[0]?.type !== 'ObjectExpression') return;
            for (const property of call.arguments[0].properties) {
              if (property.type !== 'Property') continue;
              const key = property.key;
              if ((!property.computed && key.type === 'Identifier' && key.name === 'host') ||
                  (key.type === 'Literal' && key.value === 'host')) {
                context.report({ node: property, messageId: 'forbidden' });
              }
            }
          }
        };
      }
    }
  }
};
