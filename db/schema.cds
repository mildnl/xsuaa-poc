namespace demo;

entity Vendors {
  key ID     : UUID;
      name   : String(111);
      rating : Integer default 3;
      active : Boolean default true;
}
