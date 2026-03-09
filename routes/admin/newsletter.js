
const express = require('express');

module.exports = (db, requireAdmin, requirePermission, sendEmail, BASE_URL) => {
    const router = express.Router();

    // Debugging middleware for this router
    router.use((req, res, next) => {
        console.log(`[NEWSLETTER ROUTER] ${req.method} ${req.path} (Original: ${req.originalUrl})`);
        next();
    });

    // ====================================================
    // NEWSLETTER DASHBOARD / HUB
    // ====================================================
    // These are handled by the main /admin GET route with view=newsletter
    // But we keep the logic here for consistency if we ever move the main view

    // ====================================================
    // SMTP DIAGNOSTIC (STAIRWAY TO HEAVEN)
    // ====================================================
    router.post('/test-smtp', requireAdmin, requirePermission('can_manage_site'), async (req, res) => {
        console.log('\n📧 [SMTP DIAGNOSTIC] POST /admin/newsletter/test-smtp hit');

        // Capture console logs to return to frontend
        const logs = [];
        const originalLog = console.log;
        const originalWarn = console.warn;
        const originalError = console.error;

        console.log = (...args) => {
            logs.push({ type: 'info', msg: args.join(' '), time: new Date().toLocaleTimeString() });
            originalLog.apply(console, args);
        };
        console.warn = (...args) => {
            logs.push({ type: 'warn', msg: args.join(' '), time: new Date().toLocaleTimeString() });
            originalWarn.apply(console, args);
        };
        console.error = (...args) => {
            logs.push({ type: 'error', msg: args.join(' '), time: new Date().toLocaleTimeString() });
            originalError.apply(console, args);
        };

        try {
            const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_NOTIFY_EMAIL || 'support@gamingzone.com';
            console.log(`Starting diagnostic test for: ${adminEmail}...`);

            const subject = "📧 Nexus SMTP Diagnostic Protocol - Gaming Zone";
            const text = "Diagnostic test message. If you see this, your SMTP core is functional.";
            const html = `
                <div style="background: #0f172a; color: #f1f5f9; padding: 40px; font-family: sans-serif; border-radius: 12px; border: 1px solid #1e293b;">
                    <h1 style="color: #06b6d4; margin: 0 0 20px 0;">SMTP Core Active</h1>
                    <p style="font-size: 16px; line-height: 1.6;">This is an automated diagnostic signal to verify the integrity of the Nexus Broadcast Terminal.</p>
                    <div style="margin-top: 30px; padding: 20px; background: rgba(0,0,0,0.3); border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
                        <p style="margin: 0; font-family: monospace; color: #94a3b8;">Protocol: Brevo SMTP Relay</p>
                        <p style="margin: 5px 0 0 0; font-family: monospace; color: #94a3b8;">Timestamp: ${new Date().toISOString()}</p>
                    </div>
                </div>
            `;

            const sent = await sendEmail(adminEmail, subject, text, html);

            // Restore console
            console.log = originalLog;
            console.warn = originalWarn;
            console.error = originalError;

            if (sent) {
                console.log('✅ Diagnostic signal dispatched successfully.');
                return res.json({
                    success: true,
                    message: 'Diagnostic signal dispatched successfully.',
                    logs: logs
                });
            } else {
                console.error('❌ Diagnostic signal failed to route.');
                return res.json({
                    success: false,
                    message: 'Diagnostic signal failed to route. Check console for transport errors.',
                    logs: logs
                });
            }
        } catch (err) {
            // Restore console
            console.log = originalLog;
            console.warn = originalWarn;
            console.error = originalError;

            console.error('[SMTP DIAGNOSTIC] Critical failure:', err);
            return res.json({
                success: false,
                message: 'Critical diagnostic failure: ' + err.message,
                logs: logs
            });
        }
    });

    // ====================================================
    // CAMPAIGN ORCHESTRATION
    // ====================================================
    router.post('/broadcast', requireAdmin, requirePermission('can_manage_site'), async (req, res) => {
        const { subject_ar, subject_en, content_ar, content_en, target } = req.body;

        if (!subject_ar || !subject_en || !content_ar || !content_en) {
            return res.status(400).json({ success: false, message: 'All directive fields are mandatory.' });
        }

        console.log(`[NEWSLETTER] New broadcast initiative: ${subject_en} (Target: ${target || 'all'})`);

        // 1. Log the campaign in history
        db.run("INSERT INTO newsletter_campaigns (subject_ar, subject_en, content_ar, content_en, status) VALUES (?, ?, ?, ?, 'Transmitting')",
            [subject_ar, subject_en, content_ar, content_en],
            function (err) {
                if (err) {
                    console.error('[NEWSLETTER] Failed to log campaign:', err);
                    return res.status(500).json({ success: false, message: 'Failed to initialize campaign log.' });
                }

                const campaignId = this.lastID;
                res.json({ success: true, message: 'Broadcast sequence initiated.', campaignId });

                // 2. Fetch target nodes (subscribers)
                db.all("SELECT id, email FROM newsletter_subscribers WHERE is_active = 1", [], (err, subscribers) => {
                    if (err) {
                        console.error('[NEWSLETTER] Failed to fetch subscribers:', err);
                        db.run("UPDATE newsletter_campaigns SET status = 'Critical Failure' WHERE id = ?", [campaignId]);
                        return;
                    }

                    if (!subscribers || subscribers.length === 0) {
                        console.log('[NEWSLETTER] No active target nodes found.');
                        db.run("UPDATE newsletter_campaigns SET status = 'Sent (No Recipients)', sent_at = CURRENT_TIMESTAMP WHERE id = ?", [campaignId]);
                        return;
                    }

                    // 3. Batch Transmission Sequence
                    const BATCH_SIZE = 10;
                    const DELAY_MS = 2000;
                    let currentIndex = 0;

                    function transmitBatch() {
                        const batch = subscribers.slice(currentIndex, currentIndex + BATCH_SIZE);
                        if (batch.length === 0) {
                            console.log(`[NEWSLETTER] Broadcast protocol ${campaignId} complete.`);
                            db.run("UPDATE newsletter_campaigns SET status = 'Broadcast Complete', sent_at = CURRENT_TIMESTAMP WHERE id = ?", [campaignId]);
                            return;
                        }

                        console.log(`[NEWSLETTER] Transmitting batch ${Math.floor(currentIndex / BATCH_SIZE) + 1}...`);

                        const missions = batch.map(sub => {
                            return new Promise((resolve) => {
                                const emailHtml = `
<!DOCTYPE html>
<html dir="ltr">
<head>
  <style>
    body { margin: 0; padding: 0; background-color: #030712; font-family: -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .main-table { background-color: #030712; padding: 40px 0; }
    .container { background-color: #0f1419; border-radius: 20px; overflow: hidden; box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.6); max-width: 600px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.05); }
    .gradient-bar { height: 4px; background: linear-gradient(90deg, #f59e0b, #06b6d4, #8b5cf6, #ec4899, #f59e0b); }
    .header { padding: 50px 40px 35px; text-align: center; background: linear-gradient(180deg, rgba(6, 182, 212, 0.06) 0%, rgba(15, 20, 25, 0) 100%); }
    .icon-box { display: inline-block; width: 60px; height: 60px; line-height: 60px; border-radius: 16px; background: rgba(6, 182, 212, 0.1); border: 1px solid rgba(6, 182, 212, 0.2); margin-bottom: 20px; font-size: 28px; text-align: center; color: #06b6d4; }
    .brand-name { margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px; color: #ffffff; text-transform: uppercase; }
    .content-area { padding: 40px; }
    .section-en { margin-bottom: 40px; border-left: 4px solid #06b6d4; padding-left: 20px; text-align: left; }
    .section-ar { border-right: 4px solid #f59e0b; padding-right: 20px; text-align: right; direction: rtl; }
    .subject { color: #ffffff; margin: 0 0 15px 0; font-size: 22px; font-weight: 700; }
    .message { color: #94a3b8; font-size: 16px; line-height: 1.8; white-space: pre-wrap; }
    .footer { text-align: center; padding: 30px; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.03); }
    .footer-text { font-size: 12px; color: #475569; margin: 0; text-transform: uppercase; letter-spacing: 1px; }
    .unsubscribe-link { margin-top: 15px; display: inline-block; color: #06b6d4; text-decoration: none; font-size: 11px; font-weight: 700; opacity: 0.7; }
    .unsubscribe-link:hover { opacity: 1; text-decoration: underline; }
  </style>
</head>
<body>
  <table width="100%" cellpadding="0" cellspacing="0" class="main-table">
    <tr>
      <td align="center">
        <div class="container">
          <div class="gradient-bar"></div>
          <div class="header">
            <div class="icon-box">📡</div>
            <h1 class="brand-name">Gaming Zone</h1>
            <p style="color: #06b6d4; font-size: 11px; font-weight: 800; letter-spacing: 3px; margin: 15px 0 0;">VANGUARD INTEL UPDATE</p>
          </div>
          
          <div class="content-area">
            <!-- English Directive -->
            <div class="section-en">
              <h2 class="subject">${subject_en}</h2>
              <div class="message">${content_en}</div>
            </div>

            <!-- Arabic Directive -->
            <div class="section-ar">
              <h2 class="subject">${subject_ar}</h2>
              <div class="message">${content_ar}</div>
            </div>
          </div>

          <div class="footer">
            <p class="footer-text">Security Protocol: AES-256 Nexus encrypted broadcast</p>
            <a href="${BASE_URL}/newsletter/unsubscribe?email=${encodeURIComponent(sub.email)}" class="unsubscribe-link">TERMINATE INTEL FEED (UNSUBSCRIBE)</a>
          </div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
                                `;

                                sendEmail(sub.email, `${subject_en} | ${subject_ar}`, content_en + '\n\n' + content_ar, emailHtml)
                                    .then(sent => {
                                        db.run("INSERT INTO newsletter_send_logs (campaign_id, subscriber_id, status) VALUES (?, ?, ?)",
                                            [campaignId, sub.id, sent ? 'Delivered' : 'Failed']);
                                        resolve();
                                    })
                                    .catch(err => {
                                        console.error(`[NEWSLETTER] Error route to ${sub.email}:`, err.message);
                                        db.run("INSERT INTO newsletter_send_logs (campaign_id, subscriber_id, status, error_message) VALUES (?, ?, 'Failed', ?)",
                                            [campaignId, sub.id, err.message]);
                                        resolve();
                                    });
                            });
                        });

                        Promise.all(missions).then(() => {
                            currentIndex += BATCH_SIZE;
                            setTimeout(transmitBatch, DELAY_MS);
                        });
                    }

                    transmitBatch();
                });
            });
    });

    return router;
};
