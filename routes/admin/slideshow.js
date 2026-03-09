const express = require('express');
const router = express.Router();

module.exports = function(db, requireAdmin, requirePermission, upload) {
  // POST /admin/slideshow/add
  router.post('/add', requireAdmin, requirePermission('can_manage_products'), upload.single('image'), (req, res) => {
    const { title_ar, title_en, link_url, display_order, active } = req.body;
    const lang = req.session.lang || 'ar';
    
    if (!req.file) {
      return res.redirect('/admin?view=slideshow&error=image_required');
    }
    
    const imageUrl = `/uploads/${req.file.filename}`;
    const isActive = active === 'on' || active === '1' ? 1 : 0;
    const order = parseInt(display_order) || 0;
    
    // Check if we already have 5 active slides
    db.get("SELECT COUNT(*) as count FROM slideshow WHERE active = 1", [], (err, row) => {
      if (err) {
        console.error(err);
        return res.redirect('/admin?view=slideshow&error=db_error');
      }
      
      if (row.count >= 5 && isActive) {
        return res.redirect('/admin?view=slideshow&error=max_slides');
      }
      
      db.run(`INSERT INTO slideshow (image_url, title_ar, title_en, link_url, display_order, active) 
              VALUES (?, ?, ?, ?, ?, ?)`,
        [imageUrl, title_ar || '', title_en || '', link_url || '', order, isActive],
        function(err) {
          if (err) {
            console.error(err);
            return res.redirect('/admin?view=slideshow&error=add_failed');
          }
          res.redirect('/admin?view=slideshow&success=slide_added');
        }
      );
    });
  });

  return router;
};

