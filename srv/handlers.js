export default (srv) => {
  const { Vendors } = srv.entities;

  srv.before('CREATE', 'Vendors', (req) => {
    if (!req.user.is('Admin')) req.reject(403, 'Admin role required');
  });

  srv.on('PromoteVendor', async (req) => {
    if (!req.user.is('Admin')) req.reject(403, 'Admin role required');
    const { ID } = req.data;
    const n = await UPDATE(Vendors).set({ rating: { '+=': 1 } }).where({ ID });
    return n ? 'OK' : 'Not found';
  });
};
