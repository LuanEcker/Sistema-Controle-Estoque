describe('Production Inventory System', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display home page', () => {
    cy.contains('Welcome to Production Inventory System').should('be.visible');
  });

  it('should navigate to products page', () => {
    cy.contains('Products').click();
    cy.url().should('include', '/products');
    cy.contains('New Product').should('be.visible');
  });

  it('should navigate to raw materials page', () => {
    cy.contains('Raw Materials').click();
    cy.url().should('include', '/raw-materials');
    cy.contains('New Material').should('be.visible');
  });

  it('should navigate to production page', () => {
    cy.contains('Production').click();
    cy.url().should('include', '/production');
    cy.contains('Production Suggestions').should('be.visible');
  });

  it('should create a new raw material', () => {
    cy.contains('Raw Materials').click();
    cy.contains('New Material').click();
    
    cy.get('input[name="name"]').type('Steel');
    cy.get('input[name="quantityInStock"]').type('100');
    cy.contains('Create').click();
    
    cy.contains('Steel').should('be.visible');
  });

  it('should create a new product', () => {
    cy.contains('Raw Materials').click();
    cy.contains('New Material').click();
    cy.get('input[name="name"]').type('Iron');
    cy.get('input[name="quantityInStock"]').type('50');
    cy.contains('Create').click();

    cy.contains('Products').click();
    cy.contains('New Product').click();
    
    cy.get('input[name="name"]').type('Car Part');
    cy.get('input[name="price"]').type('250.50');
    cy.contains('Create').click();
    
    cy.contains('Car Part').should('be.visible');
  });

  it('should display production suggestions', () => {
    cy.contains('Production').click();
    cy.contains('Refresh').click();
    cy.contains('Total Production Value').should('be.visible');
  });
});
