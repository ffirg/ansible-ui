import { InventoryHostPage } from './InventoryHostPage';

describe('InventoryHostPage', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/v2/constructed_inventories/*', {
      body: { id: 2, name: 'Constructed inventory', kind: 'constructed' },
    });
    cy.intercept('GET', '/api/v2/hosts/*', {
      body: { id: 2, name: 'localhost', inventory: 2 },
    });
  });

  it('shows Jobs for constructed inventory hosts', () => {
    cy.mount(<InventoryHostPage />, {
      path: '/inventories/:inventory_type/:id/hosts/:host_id/*',
      initialEntries: ['/inventories/constructed_inventory/2/hosts/2/details'],
    });

    cy.contains('button', 'Jobs').should('be.visible');
    cy.contains('button', 'Facts').should('not.exist');
    cy.contains('button', 'Groups').should('not.exist');
  });
});
