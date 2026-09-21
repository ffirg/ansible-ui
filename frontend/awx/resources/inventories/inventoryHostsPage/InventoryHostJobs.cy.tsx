import { InventoryHostJobs } from './InventoryHostJobs';

describe('InventoryHostJobs', () => {
  beforeEach(() => {
    cy.intercept(
      {
        method: 'GET',
        url: '/api/v2/unified_jobs/*',
        hostname: 'localhost',
      },
      { fixture: 'jobs.json' }
    ).as('getJobs');
  });

  it('queries constructed-host job summaries for constructed inventory hosts', () => {
    cy.mount(<InventoryHostJobs />, {
      path: '/inventories/:inventory_type/:id/hosts/:host_id/jobs',
      initialEntries: ['/inventories/constructed_inventory/2/hosts/2/jobs'],
    });

    cy.wait('@getJobs')
      .its('request.url')
      .should('include', 'job__job_host_summaries__constructed_host=2')
      .and('include', 'not__launch_type=sync');
    cy.contains('Workflow 1214').should('be.visible');
  });

  it('queries regular host jobs for standard inventory hosts', () => {
    cy.mount(<InventoryHostJobs />, {
      path: '/inventories/:inventory_type/:id/hosts/:host_id/jobs',
      initialEntries: ['/inventories/inventory/1/hosts/1/jobs'],
    });

    cy.wait('@getJobs')
      .its('request.url')
      .should('include', 'job__hosts=1')
      .and('include', 'not__launch_type=sync');
  });
});
