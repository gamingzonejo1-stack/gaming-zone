const express = require('express');
const router = express.Router();

module.exports = function(db, requireAdmin, requirePermission) {
  // POST /admin/policies/add
  router.post('/add', requireAdmin, requirePermission('can_manage_pages'), (req, res) => {
    const { key, slug, title_ar, title_en, content_ar, content_en, active } = req.body;
    const lang = req.session.lang || 'ar';

    if (!title_ar || !title_en) {
      return res.redirect('/admin?view=policies&error=missing_fields');
    }

    const activeValue = active === 'on' ? 1 : 0;
    const policyKey = key || slug || null; // Use key if provided, fallback to slug

    db.run(`INSERT INTO policies (key, slug, title_ar, title_en, content_ar, content_en, active) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [policyKey, slug || policyKey, title_ar, title_en, content_ar || '', content_en || '', activeValue],
      (err) => {
        if (err) {
          console.error(err);
          if (err.message.includes('UNIQUE constraint')) {
            return res.redirect('/admin?view=policies&error=key_exists');
          }
          return res.redirect('/admin?view=policies&error=add_failed');
        }
        res.redirect('/admin?view=policies&success=policy_added');
      }
    );
  });

  return router;
};

