const express = require('express');
const router = express.Router();

module.exports = function(db, requireAdmin, requirePermission) {
  // POST /admin/payment-methods/add
  router.post('/add', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
    const { name_ar, name_en, details_ar, details_en, instructions_ar, instructions_en, fee_amount, fee_percent, requires_proof, active, display_order } = req.body;
    const lang = req.session.lang || 'ar';
    
    if (!name_ar || !name_en) {
      return res.redirect('/admin?view=payment-methods&error=name_required');
    }
    
    const isActive = active === 'on' || active === '1' ? 1 : 0;
    const needsProof = requires_proof === 'on' || requires_proof === '1' ? 1 : 0;
    const feeAmt = parseFloat(fee_amount) || 0;
    const feePct = parseFloat(fee_percent) || 0;
    const order = parseInt(display_order) || 0;
    
    // Use details if provided, otherwise fallback to instructions
    const finalDetailsAr = details_ar || instructions_ar || '';
    const finalDetailsEn = details_en || instructions_en || '';
    
    db.run(`INSERT INTO payment_methods (name_ar, name_en, details_ar, details_en, instructions_ar, instructions_en, fee_amount, fee_percent, requires_proof, active, display_order) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name_ar, name_en, finalDetailsAr, finalDetailsEn, instructions_ar || '', instructions_en || '', feeAmt, feePct, needsProof, isActive, order],
      function(err) {
        if (err) {
          console.error(err);
          return res.redirect('/admin?view=payment-methods&error=add_failed');
        }
        res.redirect('/admin?view=payment-methods&success=method_added');
      }
    );
  });

  return router;
};

