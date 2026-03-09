const express = require('express');
const router = express.Router();

module.exports = function (db, requireAdmin, requirePermission) {
    // POST /admin/topup-methods/add
    router.post('/add', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
        const { name_ar, name_en, details_ar, details_en, fee_amount, fee_percent, requires_proof, active, display_order } = req.body;

        if (!name_ar || !name_en) {
            return res.redirect('/admin?view=topup-methods&error=name_required');
        }

        const isActive = active === 'on' || active === '1' ? 1 : 0;
        const needsProof = requires_proof === 'on' || requires_proof === '1' ? 1 : 0;
        const feeAmt = parseFloat(fee_amount) || 0;
        const feePct = parseFloat(fee_percent) || 0;
        const order = parseInt(display_order) || 0;

        db.run(`INSERT INTO topup_payment_methods (name_ar, name_en, details_ar, details_en, fee_amount, fee_percent, requires_proof, active, display_order) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name_ar, name_en, details_ar || '', details_en || '', feeAmt, feePct, needsProof, isActive, order],
            function (err) {
                if (err) {
                    console.error(err);
                    return res.redirect('/admin?view=topup-methods&error=add_failed');
                }
                res.redirect('/admin?view=topup-methods&success=method_added');
            }
        );
    });

    // POST /admin/topup-methods/update/:id
    router.post('/update/:id', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
        const id = req.params.id;
        const { name_ar, name_en, details_ar, details_en, fee_amount, fee_percent, requires_proof, active, display_order } = req.body;

        if (!name_ar || !name_en) {
            return res.redirect('/admin?view=topup-methods&error=name_required');
        }

        const isActive = active === 'on' || active === '1' ? 1 : 0;
        const needsProof = requires_proof === 'on' || requires_proof === '1' ? 1 : 0;
        const feeAmt = parseFloat(fee_amount) || 0;
        const feePct = parseFloat(fee_percent) || 0;
        const order = parseInt(display_order) || 0;

        db.run(`UPDATE topup_payment_methods SET name_ar = ?, name_en = ?, details_ar = ?, details_en = ?, fee_amount = ?, fee_percent = ?, requires_proof = ?, active = ?, display_order = ? WHERE id = ?`,
            [name_ar, name_en, details_ar || '', details_en || '', feeAmt, feePct, needsProof, isActive, order, id],
            function (err) {
                if (err) {
                    console.error(err);
                    return res.redirect('/admin?view=topup-methods&error=update_failed');
                }
                res.redirect('/admin?view=topup-methods&success=method_updated');
            }
        );
    });

    // POST /admin/topup-methods/delete/:id
    router.post('/delete/:id', requireAdmin, requirePermission('can_manage_orders'), (req, res) => {
        const id = req.params.id;
        db.run("DELETE FROM topup_payment_methods WHERE id = ?", [id], function (err) {
            if (err) {
                console.error(err);
                return res.redirect('/admin?view=topup-methods&error=delete_failed');
            }
            res.redirect('/admin?view=topup-methods&success=method_deleted');
        });
    });

    return router;
};
