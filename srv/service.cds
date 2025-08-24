using demo from '../db/schema';

service CatalogService @(path: 'catalog') {

  @requires: 'User'
  entity Vendors as projection on demo.Vendors;

  @requires: 'Admin'
  action PromoteVendor(ID: UUID) returns String;
}
