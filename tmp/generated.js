EJS Syntax Error:
Invalid or unexpected token in C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs while compiling ejs

If the above error is not helpful, you may want to try EJS-Lint:
https://github.com/RyanZim/EJS-Lint
Or, if you meant to create an async function, pass `async: true` as an option.
var __line = 1
  , __lines = "<section class=\"admin-section\">\n  <div class=\"admin-container\">\n    <div class=\"admin-sidebar shadow-sm\">\n      <h2 class=\"sidebar-title\">\n        <%= typeof lang !=='undefined' && lang==='en' ? 'Admin Panel' : 'لوحة التحكم' %>\n      </h2>\n      <ul class=\"sidebar-menu\">\n        <% const canManageOrders=typeof adminRole !=='undefined' && (adminRole==='superadmin' || adminRole==='manager'\n          || adminRole==='orders' ); const canManageProducts=typeof adminRole !=='undefined' &&\n          (adminRole==='superadmin' || adminRole==='manager' || adminRole==='products' ); const\n          canManageDiscounts=typeof adminRole !=='undefined' && (adminRole==='superadmin' || adminRole==='manager' ||\n          adminRole==='discounts' ); const canManageTickets=typeof adminRole !=='undefined' && (adminRole==='superadmin'\n          || adminRole==='manager' || adminRole==='support' ); const canManagePages=typeof adminRole !=='undefined' &&\n          (adminRole==='superadmin' || adminRole==='manager' ); const canManageAdmins=typeof adminRole !=='undefined' &&\n          adminRole==='superadmin' ; %>\n          <% if (canManageOrders) { %>\n            <li>\n              <a href=\"/admin?view=orders\"\n                class=\"<%= typeof view !== 'undefined' && view === 'orders' ? 'active' : '' %>\">\n                <i class=\"fas fa-shopping-cart\"></i>\n                <%= typeof lang !=='undefined' && lang==='en' ? 'Orders' : 'الطلبات' %>\n              </a>\n            </li>\n            <li>\n              <a href=\"/admin?view=payment-methods\"\n                class=\"<%= typeof view !== 'undefined' && view === 'payment-methods' ? 'active' : '' %>\">\n                <i class=\"fas fa-credit-card\"></i>\n                <%= typeof lang !=='undefined' && lang==='en' ? 'Payment Methods' : 'طرق الدفع' %>\n              </a>\n            </li>\n            <% } %>\n              <% if (canManageProducts) { %>\n                <li>\n                  <a href=\"/admin?view=products\"\n                    class=\"<%= typeof view !== 'undefined' && view === 'products' ? 'active' : '' %>\">\n                    <i class=\"fas fa-box\"></i>\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Products' : 'المنتجات' %>\n                  </a>\n                </li>\n                <li>\n                  <a href=\"/admin?view=slideshow\"\n                    class=\"<%= typeof view !== 'undefined' && view === 'slideshow' ? 'active' : '' %>\">\n                    <i class=\"fas fa-images\"></i>\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Slideshow' : 'السلايدشو' %>\n                  </a>\n                </li>\n                <% } %>\n                  <% if (canManageDiscounts) { %>\n                    <li>\n                      <a href=\"/admin?view=discounts\"\n                        class=\"<%= typeof view !== 'undefined' && view === 'discounts' ? 'active' : '' %>\">\n                        <i class=\"fas fa-percentage\"></i>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Discounts' : 'الخصومات' %>\n                      </a>\n                    </li>\n                    <% } %>\n                      <% if (canManageAdmins) { %>\n                        <li>\n                          <a href=\"/admin?view=promo-codes\"\n                            class=\"<%= typeof view !== 'undefined' && view === 'promo-codes' ? 'active' : '' %>\">\n                            <i class=\"fas fa-ticket-alt\"></i>\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Promo Codes' : 'أكواد الخصم' %>\n                          </a>\n                        </li>\n                        <% } %>\n                          <% if (canManageTickets) { %>\n                            <li>\n                              <a href=\"/admin?view=tickets\"\n                                class=\"<%= typeof view !== 'undefined' && view === 'tickets' ? 'active' : '' %>\">\n                                <i class=\"fas fa-headset\"></i>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Tickets' : 'التذاكر' %>\n                              </a>\n                            </li>\n                            <li>\n                              <a href=\"/admin?view=email-requests\"\n                                class=\"<%= typeof view !== 'undefined' && view === 'email-requests' ? 'active' : '' %>\">\n                                <i class=\"fas fa-envelope-open-text\"></i>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Email Requests' : 'طلبات البريد' %>\n                              </a>\n                            </li>\n                            <% } %>\n                              <% if (canManagePages) { %>\n                                <li>\n                                  <a href=\"/admin?view=pages\"\n                                    class=\"<%= typeof view !== 'undefined' && view === 'pages' ? 'active' : '' %>\">\n                                    <i class=\"fas fa-file-alt\"></i>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Pages' : 'الصفحات' %>\n                                  </a>\n                                </li>\n                                <li>\n                                  <a href=\"/admin?view=policies\"\n                                    class=\"<%= typeof view !== 'undefined' && view === 'policies' ? 'active' : '' %>\">\n                                    <i class=\"fas fa-shield-alt\"></i>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Policies' : 'السياسات' %>\n                                  </a>\n                                </li>\n                                <li>\n                                  <a href=\"/admin?view=faqs\"\n                                    class=\"<%= typeof view !== 'undefined' && view === 'faqs' ? 'active' : '' %>\">\n                                    <i class=\"fas fa-question-circle\"></i>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'FAQs' : 'الأسئلة الشائعة' %>\n                                  </a>\n                                </li>\n                                <% } %>\n                                  <% if (canManageAdmins) { %>\n                                    <li>\n                                      <a href=\"/admin?view=admin-users\"\n                                        class=\"<%= typeof view !== 'undefined' && view === 'admin-users' ? 'active' : '' %>\">\n                                        <i class=\"fas fa-user-shield\"></i>\n                                        <%= typeof lang !=='undefined' && lang==='en' ? 'Admin Users' : 'المدراء' %>\n                                      </a>\n                                    </li>\n                                    <li>\n                                      <a href=\"/admin?view=users\"\n                                        class=\"<%= typeof view !== 'undefined' && view === 'users' ? 'active' : '' %>\">\n                                        <i class=\"fas fa-users\"></i>\n                                        <%= typeof lang !=='undefined' && lang==='en' ? 'Users' : 'المستخدمون' %>\n                                      </a>\n                                    </li>\n                                    <% } %>\n      </ul>\n      <a href=\"/admin/logout\" class=\"btn-logout-sidebar\">\n        <i class=\"fas fa-sign-out-alt\"></i>\n        <span>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Logout' : 'تسجيل خروج' %>\n        </span>\n      </a>\n    </div>\n\n    <div class=\"admin-content-card\">\n      <!-- Stats Cards (shown on all views) -->\n      <% if (typeof stats !=='undefined' ) { %>\n        <div class=\"admin-stats\">\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-shopping-bag\"></i></div>\n            <h3>\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Orders Today' : 'الطلبات اليوم' %>\n            </h3>\n            <p class=\"stat-number\">\n              <%= stats.todayOrders || 0 %>\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-money-check-alt\"></i></div>\n            <h3>\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Pending Proof' : 'انتظار الإثبات' %>\n            </h3>\n            <p class=\"stat-number\">\n              <%= stats.pendingProof || 0 %>\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-ticket-alt\"></i></div>\n            <h3>\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Open Tickets' : 'تذاكر مفتوحة' %>\n            </h3>\n            <p class=\"stat-number\">\n              <%= stats.openTickets || 0 %>\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-cubes\"></i></div>\n            <h3>\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Active Products' : 'منتجات نشطة' %>\n            </h3>\n            <p class=\"stat-number\">\n              <%= stats.activeProducts || 0 %>\n            </p>\n          </div>\n        </div>\n        <% } %>\n\n          <% if (typeof view !=='undefined' && view==='products' ) { %>\n            <!-- Products Management -->\n            <h1 class=\"admin-page-title\">\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Products Management' : 'إدارة المنتجات' %>\n            </h1>\n\n            <div class=\"add-product-card\">\n              <h2>\n                <%= typeof lang !=='undefined' && lang==='en' ? 'Add New Product' : 'إضافة منتج جديد' %>\n              </h2>\n              <form action=\"/admin/products/add\" method=\"POST\" enctype=\"multipart/form-data\" class=\"product-form\">\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"name_ar\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Name (Arabic)' : 'الاسم (عربي)' %>\n                    </label>\n                    <input type=\"text\" id=\"name_ar\" name=\"name_ar\" required>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"name_en\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Name (English)' : 'الاسم (إنجليزي)' %>\n                    </label>\n                    <input type=\"text\" id=\"name_en\" name=\"name_en\" required>\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"platform\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Platform' : 'المنصة' %>\n                    </label>\n                    <select id=\"platform\" name=\"platform\" required>\n                      <option value=\"PS4\">PS4</option>\n                      <option value=\"PS5\">PS5</option>\n                      <option value=\"Xbox\">Xbox</option>\n                      <option value=\"PC\">PC</option>\n                      <option value=\"Other\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Other' : 'أخرى' %>\n                      </option>\n                    </select>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"type\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %>\n                    </label>\n                    <select id=\"type\" name=\"type\" required>\n                      <option value=\"primary\">تفعيل رئيسي (Primary)</option>\n                      <option value=\"secondary\">تفعيل ثانوي (Secondary)</option>\n                      <option value=\"full-access\">تحكّم كامل (Full Access)</option>\n                      <option value=\"ps-plus\">اشتراك بلايستيشن بلس</option>\n                      <option value=\"subscription\">اشتراكات</option>\n                    </select>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"price_jd\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Price (JD)' : 'السعر (JD)' %>\n                    </label>\n                    <input type=\"number\" id=\"price_jd\" name=\"price_jd\" step=\"0.01\" required>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"old_price_jd\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Old Price (JD) - Optional'\n                        : 'السعر القديم (JD) - اختياري' %>\n                    </label>\n                    <input type=\"number\" id=\"old_price_jd\" name=\"old_price_jd\" step=\"0.01\"\n                      placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'For sale pricing' : 'للعروض' %>\">\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"on_sale\" id=\"on_sale\">\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'On Sale' : 'عرض' %>\n                      </span>\n                    </label>\n                    <input type=\"number\" id=\"sale_price_jd\" name=\"sale_price_jd\" step=\"0.01\"\n                      placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Sale Price (JD)' : 'سعر العرض (JD)' %>\"\n                      class=\"admin-mt-2\" style=\"display: none;\">\n                    <label class=\"checkbox-label admin-mt-2\">\n                      <input type=\"checkbox\" name=\"price_highlight_green\">\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Highlight price in green'\n                          : 'تمييز السعر بالأخضر' %>\n                      </span>\n                    </label>\n                  </div>\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"track_stock\" id=\"track_stock_new\">\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Track Stock' : 'تتبع المخزون' %>\n                      </span>\n                    </label>\n                    <input type=\"number\" id=\"stock_new\" name=\"stock\" min=\"0\"\n                      placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Stock Quantity' : 'الكمية' %>\"\n                      class=\"admin-mt-2\" style=\"display: none;\">\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"description_ar\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Description (Arabic)' : 'الوصف (عربي)' %>\n                    </label>\n                    <textarea id=\"description_ar\" name=\"description_ar\" rows=\"3\"></textarea>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"description_en\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Description (English)' : 'الوصف (إنجليزي)' %>\n                    </label>\n                    <textarea id=\"description_en\" name=\"description_en\" rows=\"3\"></textarea>\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"image\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Product Image' : 'صورة المنتج' %>\n                    </label>\n                    <input type=\"file\" id=\"image\" name=\"image\" accept=\"image/jpeg,image/jpg,image/png,image/webp\">\n                    <small>\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Max 2MB. JPG, PNG, WEBP only'\n                        : 'الحد الأقصى 2 ميجابايت. JPG, PNG, WEBP فقط' %>\n                    </small>\n                  </div>\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"active\" checked>\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                      </span>\n                    </label>\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"hot_deal\" id=\"hot_deal_new\">\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Hot Deal' : 'عرض ساخن' %>\n                      </span>\n                    </label>\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"best_seller\" id=\"best_seller_new\">\n                      <span>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Best Seller' : 'الأكثر مبيعاً' %>\n                      </span>\n                    </label>\n                    <!-- Legacy support -->\n                    <input type=\"hidden\" name=\"is_hot_deal\" id=\"is_hot_deal_new_hidden\">\n                    <input type=\"hidden\" name=\"is_best_seller\" id=\"is_best_seller_new_hidden\">\n                  </div>\n                </div>\n                <button type=\"submit\" class=\"btn-premium btn-save\">\n                  <%= typeof lang !=='undefined' && lang==='en' ? 'Add' : 'إضافة' %>\n                </button>\n              </form>\n            </div>\n\n            <div class=\"products-list\">\n              <h2>\n                <%= typeof lang !=='undefined' && lang==='en' ? 'Current Products' : 'المنتجات الحالية' %>\n              </h2>\n              <% if (typeof products !=='undefined' && products.length> 0) { %>\n                <div class=\"products-table\">\n                  <% products.forEach(product=> { %>\n                    <div class=\"product-row\" data-id=\"<%= product.id %>\">\n                      <form action=\"/admin/products/<%= product.id %>/edit\" method=\"POST\" enctype=\"multipart/form-data\"\n                        class=\"edit-product-form\">\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Name (AR)' : 'الاسم (عربي)' %>\n                            </label>\n                            <input type=\"text\" name=\"name_ar\" value=\"<%= product.name_ar || product.name || '' %>\"\n                              required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Name (EN)' : 'الاسم (إنجليزي)' %>\n                            </label>\n                            <input type=\"text\" name=\"name_en\" value=\"<%= product.name_en || product.name || '' %>\"\n                              required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Platform' : 'المنصة' %>\n                            </label>\n                            <select name=\"platform\" required>\n                              <option value=\"PS4\" <%= product.platform==='PS4' ? 'selected' : '' %>>PS4</option>\n                              <option value=\"PS5\" <%= product.platform==='PS5' ? 'selected' : '' %>>PS5</option>\n                              <option value=\"Xbox\" <%= product.platform==='Xbox' ? 'selected' : '' %>>Xbox</option>\n                              <option value=\"PC\" <%= product.platform==='PC' ? 'selected' : '' %>>PC</option>\n                              <option value=\"Other\" <%= product.platform==='Other' ? 'selected' : '' %>><%= typeof lang\n                                  !=='undefined' && lang==='en' ? 'Other' : 'أخرى' %>\n                              </option>\n                            </select>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %>\n                            </label>\n                            <select name=\"type\" required>\n                              <option value=\"primary\" <%= product.type==='primary' ? 'selected' : '' %>>تفعيل رئيسي\n                                (Primary)</option>\n                              <option value=\"secondary\" <%= product.type==='secondary' ? 'selected' : '' %>>تفعيل ثانوي\n                                (Secondary)</option>\n                              <option value=\"full-access\" <%= product.type==='full-access' ? 'selected' : '' %>>تحكّم\n                                كامل (Full Access)</option>\n                              <option value=\"ps-plus\" <%= product.type==='ps-plus' ? 'selected' : '' %>>اشتراك بلايستيشن\n                                بلس</option>\n                              <option value=\"subscription\" <%= product.type==='subscription' ? 'selected' : '' %>\n                                >اشتراكات</option>\n                            </select>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Price (JD)' : 'السعر (JD)' %>\n                            </label>\n                            <input type=\"number\" name=\"price_jd\" value=\"<%= product.price_jd %>\" step=\"0.01\" required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Old Price (JD) - Optional'\n                                : 'السعر القديم (JD) - اختياري' %>\n                            </label>\n                            <input type=\"number\" name=\"old_price_jd\" value=\"<%= product.old_price_jd || '' %>\"\n                              step=\"0.01\"\n                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'For sale pricing' : 'للعروض' %>\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"on_sale\" id=\"on_sale_<%= product.id %>\"\n                                <%= product.on_sale===1 ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'On Sale' : 'عرض' %>\n                              </span>\n                            </label>\n                            <input type=\"number\" id=\"sale_price_jd_<%= product.id %>\" name=\"sale_price_jd\"\n                              value=\"<%= product.sale_price_jd || '' %>\" step=\"0.01\"\n                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Sale Price (JD)' : 'سعر العرض (JD)' %>\"\n                              class=\"admin-mt-2 <%= product.on_sale === 1 ? '' : 'admin-hidden' %>\">\n                            <label class=\"checkbox-label admin-mt-2\">\n                              <input type=\"checkbox\" name=\"price_highlight_green\" <%= product.price_highlight_green===1\n                                ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Highlight price in green'\n                                  : 'تمييز السعر بالأخضر' %>\n                              </span>\n                            </label>\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"track_stock\" id=\"track_stock_<%= product.id %>\"\n                                <%= product.track_stock===1 ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Track Stock' : 'تتبع المخزون' %>\n                              </span>\n                            </label>\n                            <input type=\"number\" id=\"stock_<%= product.id %>\" name=\"stock\" min=\"0\"\n                              value=\"<%= product.stock !== null && product.stock !== undefined ? product.stock : '' %>\"\n                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Stock Quantity' : 'الكمية' %>\"\n                              class=\"admin-mt-2 <%= product.track_stock === 1 ? '' : 'admin-hidden' %>\">\n                            <% if (product.track_stock===1) { %>\n                              <small class=\"admin-block admin-mt-1\" style=\"color: var(--text-secondary);\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Current stock:' : 'المخزون الحالي:' %>\n                                  <%= product.stock !==null && product.stock !==undefined ? product.stock : '0' %>\n                              </small>\n                              <% } %>\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Description (AR)' : 'الوصف (عربي)' %>\n                            </label>\n                            <textarea name=\"description_ar\" rows=\"2\"><%= product.description_ar || '' %></textarea>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Description (EN)' : 'الوصف (إنجليزي)' %>\n                            </label>\n                            <textarea name=\"description_en\" rows=\"2\"><%= product.description_en || '' %></textarea>\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Image' : 'الصورة' %>\n                            </label>\n                            <% if (product.image_url) { %>\n                              <img src=\"<%= product.image_url %>\" alt=\"Product\" class=\"admin-img-preview admin-mb-2\">\n                              <% } %>\n                                <input type=\"file\" name=\"image\" accept=\"image/jpeg,image/jpg,image/png,image/webp\">\n                                <small>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Leave empty to keep current'\n                                    : 'اتركه فارغاً للاحتفاظ بالصورة الحالية' %>\n                                </small>\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"active\" <%= product.active===1 ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                              </span>\n                            </label>\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"hot_deal\" id=\"hot_deal_<%= product.id %>\"\n                                <%= (product.hot_deal===1 || product.is_hot_deal===1) ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Hot Deal' : 'عرض ساخن' %>\n                              </span>\n                            </label>\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"best_seller\" id=\"best_seller_<%= product.id %>\"\n                                <%= (product.best_seller===1 || product.is_best_seller===1) ? 'checked' : '' %>>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Best Seller' : 'الأكثر مبيعاً' %>\n                              </span>\n                            </label>\n                            <!-- Legacy support - sync with new checkboxes -->\n                            <input type=\"hidden\" name=\"is_hot_deal\" id=\"is_hot_deal_<%= product.id %>_hidden\">\n                            <input type=\"hidden\" name=\"is_best_seller\" id=\"is_best_seller_<%= product.id %>_hidden\">\n                          </div>\n                          <div class=\"form-actions\">\n                            <button type=\"submit\" class=\"btn-premium btn-save\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' %>\n                            </button>\n                            <button type=\"button\" class=\"btn-premium btn-delete\"\n                              onclick=\"deleteProduct(<%= product.id %>)\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' %>\n                            </button>\n                          </div>\n                        </div>\n                      </form>\n                    </div>\n                    <% }); %>\n                </div>\n                <% } else { %>\n                  <p>\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'No products' : 'لا توجد منتجات' %>\n                  </p>\n                  <% } %>\n            </div>\n\n            <% } else if (typeof view !=='undefined' && view==='payment-methods' ) { %>\n              <!-- Payment Methods Management -->\n              <h1 class=\"admin-page-title\">\n                <%= typeof lang !=='undefined' && lang==='en' ? 'Payment Methods Management' : 'إدارة طرق الدفع' %>\n              </h1>\n\n              <div class=\"add-product-card\">\n                <h2>\n                  <%= typeof lang !=='undefined' && lang==='en' ? 'Add New Payment Method' : 'إضافة طريقة دفع جديدة' %>\n                </h2>\n                <form action=\"/admin/payment-methods/add\" method=\"POST\" class=\"product-form\">\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_name_ar\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Name (Arabic)' : 'الاسم (عربي)' %> *\n                      </label>\n                      <input type=\"text\" id=\"pm_name_ar\" name=\"name_ar\" required>\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_name_en\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Name (English)' : 'الاسم (إنجليزي)' %> *\n                      </label>\n                      <input type=\"text\" id=\"pm_name_en\" name=\"name_en\" required>\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_instructions_ar\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Instructions (Arabic)' : 'التعليمات (عربي)' %>\n                      </label>\n                      <textarea id=\"pm_instructions_ar\" name=\"instructions_ar\" rows=\"3\"\n                        placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Payment instructions...' : 'تعليمات الدفع...' %>\"></textarea>\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_instructions_en\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Instructions (English)' : 'التعليمات (إنجليزي)'\n                          %>\n                      </label>\n                      <textarea id=\"pm_instructions_en\" name=\"instructions_en\" rows=\"3\"\n                        placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Payment instructions...' : 'Payment instructions...' %>\"></textarea>\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_fee_amount\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Fixed Fee (JD)' : 'رسوم ثابتة (JD)' %>\n                      </label>\n                      <input type=\"number\" id=\"pm_fee_amount\" name=\"fee_amount\" step=\"0.01\" value=\"0\" min=\"0\">\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_fee_percent\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Percentage Fee (%)' : 'رسوم نسبة مئوية (%)' %>\n                      </label>\n                      <input type=\"number\" id=\"pm_fee_percent\" name=\"fee_percent\" step=\"0.01\" value=\"0\" min=\"0\"\n                        max=\"100\">\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_display_order\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' %>\n                      </label>\n                      <input type=\"number\" id=\"pm_display_order\" name=\"display_order\" value=\"0\" min=\"0\">\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label class=\"checkbox-label\">\n                        <input type=\"checkbox\" name=\"requires_proof\" checked>\n                        <span>\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Requires Payment Proof' : 'يتطلب إثبات دفع' %>\n                        </span>\n                      </label>\n                    </div>\n                    <div class=\"form-group\">\n                      <label class=\"checkbox-label\">\n                        <input type=\"checkbox\" name=\"active\" checked>\n                        <span>\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                        </span>\n                      </label>\n                    </div>\n                  </div>\n                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Add Payment Method' : 'إضافة طريقة دفع' %>\n                  </button>\n                </form>\n              </div>\n\n              <div class=\"products-list\">\n                <h2>\n                  <%= typeof lang !=='undefined' && lang==='en' ? 'Current Payment Methods' : 'طرق الدفع الحالية' %>\n                </h2>\n                <% if (typeof paymentMethods !=='undefined' && paymentMethods && paymentMethods.length> 0) { %>\n                  <div class=\"products-table\">\n                    <% paymentMethods.forEach(method=> { %>\n                      <div class=\"product-row\" data-id=\"<%= method.id %>\">\n                        <form action=\"/admin/payment-methods/<%= method.id %>/update\" method=\"POST\"\n                          class=\"edit-product-form\">\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Name (AR)' : 'الاسم (عربي)' %>\n                              </label>\n                              <input type=\"text\" name=\"name_ar\" value=\"<%= method.name_ar || '' %>\" required>\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Name (EN)' : 'الاسم (إنجليزي)' %>\n                              </label>\n                              <input type=\"text\" name=\"name_en\" value=\"<%= method.name_en || '' %>\" required>\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Instructions (AR)' : 'التعليمات (عربي)'\n                                  %>\n                              </label>\n                              <textarea name=\"instructions_ar\" rows=\"2\"><%= method.instructions_ar || '' %></textarea>\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Instructions (EN)'\n                                  : 'التعليمات (إنجليزي)' %>\n                              </label>\n                              <textarea name=\"instructions_en\" rows=\"2\"><%= method.instructions_en || '' %></textarea>\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Fixed Fee (JD)' : 'رسوم ثابتة (JD)' %>\n                              </label>\n                              <input type=\"number\" name=\"fee_amount\" value=\"<%= method.fee_amount || 0 %>\" step=\"0.01\"\n                                min=\"0\">\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Percentage Fee (%)'\n                                  : 'رسوم نسبة مئوية (%)' %>\n                              </label>\n                              <input type=\"number\" name=\"fee_percent\" value=\"<%= method.fee_percent || 0 %>\"\n                                step=\"0.01\" min=\"0\" max=\"100\">\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' %>\n                              </label>\n                              <input type=\"number\" name=\"display_order\" value=\"<%= method.display_order || 0 %>\"\n                                min=\"0\">\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label class=\"checkbox-label\">\n                                <input type=\"checkbox\" name=\"requires_proof\" <%= method.requires_proof===1 ? 'checked'\n                                  : '' %>>\n                                <span>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Requires Proof' : 'يتطلب إثبات' %>\n                                </span>\n                              </label>\n                            </div>\n                            <div class=\"form-group\">\n                              <label class=\"checkbox-label\">\n                                <input type=\"checkbox\" name=\"active\" <%= method.active===1 ? 'checked' : '' %>>\n                                <span>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                                </span>\n                              </label>\n                            </div>\n                            <div class=\"form-actions\">\n                              <button type=\"submit\" class=\"btn-premium btn-save\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' %>\n                              </button>\n                              <button type=\"button\" class=\"btn-premium btn-delete\"\n                                onclick=\"deletePaymentMethod(<%= method.id %>)\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' %>\n                              </button>\n                              <form action=\"/admin/payment-methods/<%= method.id %>/toggle\" method=\"POST\"\n                                class=\"admin-inline\">\n                                <button type=\"submit\" class=\"btn-premium btn-toggle\">\n                                  <%= method.active===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Disable'\n                                    : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Enable' : 'تفعيل' ) %>\n                                </button>\n                              </form>\n                            </div>\n                          </div>\n                        </form>\n                      </div>\n                      <% }); %>\n                  </div>\n                  <% } else { %>\n                    <p>\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'No payment methods added yet.'\n                        : 'لم تتم إضافة طرق دفع بعد.' %>\n                    </p>\n                    <% } %>\n              </div>\n\n              <% } else if (typeof view !=='undefined' && view==='slideshow' ) { %>\n                <!-- Slideshow Management -->\n                <h1 class=\"admin-page-title\">\n                  <%= typeof lang !=='undefined' && lang==='en' ? 'Slideshow Management' : 'إدارة السلايدشو' %>\n                </h1>\n\n                <div class=\"add-product-card\">\n                  <h2>\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Add New Slide' : 'إضافة شريحة جديدة' %>\n                  </h2>\n                  <form action=\"/admin/slideshow/add\" method=\"POST\" enctype=\"multipart/form-data\" class=\"product-form\">\n                    <div class=\"form-row\">\n                      <div class=\"form-group\">\n                        <label for=\"slide_image\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Image' : 'الصورة' %> *\n                        </label>\n                        <input type=\"file\" id=\"slide_image\" name=\"image\" accept=\"image/*\" required>\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_title_ar\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Title (Arabic)' : 'العنوان (عربي)' %>\n                        </label>\n                        <input type=\"text\" id=\"slide_title_ar\" name=\"title_ar\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_title_en\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Title (English)' : 'العنوان (إنجليزي)' %>\n                        </label>\n                        <input type=\"text\" id=\"slide_title_en\" name=\"title_en\">\n                      </div>\n                    </div>\n                    <div class=\"form-row\">\n                      <div class=\"form-group\">\n                        <label for=\"slide_link\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Link URL (optional)' : 'رابط (اختياري)' %>\n                        </label>\n                        <input type=\"url\" id=\"slide_link\" name=\"link_url\" placeholder=\"https://...\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_order\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' %>\n                        </label>\n                        <input type=\"number\" id=\"slide_order\" name=\"display_order\" value=\"0\" min=\"0\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label class=\"checkbox-label\">\n                          <input type=\"checkbox\" name=\"active\" checked>\n                          <span>\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                          </span>\n                        </label>\n                      </div>\n                    </div>\n                    <button type=\"submit\" class=\"btn-premium btn-save\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Add Slide' : 'إضافة شريحة' %>\n                    </button>\n                  </form>\n                </div>\n\n                <div class=\"products-list\">\n                  <h2>\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Current Slides' : 'الشرائح الحالية' %>\n                  </h2>\n                  <% if (typeof slideshow !=='undefined' && slideshow && slideshow.length> 0) { %>\n                    <div class=\"products-table\">\n                      <% slideshow.forEach(slide=> { %>\n                        <div class=\"product-row\" data-id=\"<%= slide.id %>\">\n                          <form action=\"/admin/slideshow/<%= slide.id %>/update\" method=\"POST\"\n                            enctype=\"multipart/form-data\" class=\"edit-product-form\">\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Current Image' : 'الصورة الحالية' %>\n                                </label>\n                                <img src=\"<%= slide.image_url %>\" alt=\"Slide\" class=\"admin-slide-preview admin-mt-2\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Change Image' : 'تغيير الصورة' %>\n                                </label>\n                                <input type=\"file\" name=\"image\" accept=\"image/*\">\n                              </div>\n                            </div>\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Title (AR)' : 'العنوان (عربي)' %>\n                                </label>\n                                <input type=\"text\" name=\"title_ar\" value=\"<%= slide.title_ar || '' %>\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Title (EN)' : 'العنوان (إنجليزي)' %>\n                                </label>\n                                <input type=\"text\" name=\"title_en\" value=\"<%= slide.title_en || '' %>\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Link URL' : 'رابط' %>\n                                </label>\n                                <input type=\"url\" name=\"link_url\" value=\"<%= slide.link_url || '' %>\">\n                              </div>\n                            </div>\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' %>\n                                </label>\n                                <input type=\"number\" name=\"display_order\" value=\"<%= slide.display_order || 0 %>\"\n                                  min=\"0\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label class=\"checkbox-label\">\n                                  <input type=\"checkbox\" name=\"active\" <%= slide.active===1 ? 'checked' : '' %>>\n                                  <span>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                                  </span>\n                                </label>\n                              </div>\n                              <div class=\"form-actions\">\n                                <button type=\"submit\" class=\"btn-premium btn-save\">\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' %>\n                                </button>\n                                <button type=\"button\" class=\"btn-premium btn-delete\"\n                                  onclick=\"deleteSlide(<%= slide.id %>)\">\n                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' %>\n                                </button>\n                                <form action=\"/admin/slideshow/<%= slide.id %>/toggle\" method=\"POST\"\n                                  class=\"admin-inline\">\n                                  <button type=\"submit\" class=\"btn-premium btn-toggle\">\n                                    <%= slide.active===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Disable'\n                                      : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Enable' : 'تفعيل' ) %>\n                                  </button>\n                                </form>\n                              </div>\n                            </div>\n                          </form>\n                        </div>\n                        <% }); %>\n                    </div>\n                    <% } else { %>\n                      <p>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'No slides added yet.'\n                          : 'لم تتم إضافة شرائح بعد.' %>\n                      </p>\n                      <% } %>\n                </div>\n\n                <% } else if (typeof view !=='undefined' && view==='discounts' ) { %>\n                  <!-- Discounts Management -->\n                  <h1 class=\"admin-page-title\">\n                    <%= typeof lang !=='undefined' && lang==='en' ? 'Discounts Management' : 'إدارة الخصومات' %>\n                  </h1>\n\n                  <div class=\"add-discount-card\">\n                    <h2>\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Add New Discount' : 'إضافة خصم جديد' %>\n                    </h2>\n                    <form action=\"/admin/discounts/add\" method=\"POST\" class=\"discount-form\">\n                      <div class=\"form-row\">\n                        <div class=\"form-group\">\n                          <label for=\"code\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Discount Code' : 'كود الخصم' %>\n                          </label>\n                          <input type=\"text\" id=\"code\" name=\"code\" required>\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"type\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %>\n                          </label>\n                          <select id=\"type\" name=\"type\" required>\n                            <option value=\"percent\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Percentage' : 'نسبة مئوية' %>\n                            </option>\n                            <option value=\"fixed\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Fixed Amount' : 'مبلغ ثابت' %>\n                            </option>\n                          </select>\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"value\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' %>\n                          </label>\n                          <input type=\"number\" id=\"value\" name=\"value\" step=\"0.01\" required>\n                        </div>\n                      </div>\n                      <div class=\"form-row\">\n                        <div class=\"form-group\">\n                          <label for=\"max_uses_total\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Max Total Uses (0 = unlimited)'\n                              : 'الحد الأقصى للاستخدامات (0 = غير محدود)' %>\n                          </label>\n                          <input type=\"number\" id=\"max_uses_total\" name=\"max_uses_total\" value=\"0\" min=\"0\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"max_uses_per_user\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Max Uses Per User'\n                              : 'الحد الأقصى لكل مستخدم' %>\n                          </label>\n                          <input type=\"number\" id=\"max_uses_per_user\" name=\"max_uses_per_user\" value=\"1\" min=\"1\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"starts_at\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Starts At' : 'يبدأ من' %>\n                          </label>\n                          <input type=\"datetime-local\" id=\"starts_at\" name=\"starts_at\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"ends_at\">\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Ends At' : 'ينتهي في' %>\n                          </label>\n                          <input type=\"datetime-local\" id=\"ends_at\" name=\"ends_at\">\n                        </div>\n                      </div>\n                      <div class=\"form-group\">\n                        <label class=\"checkbox-label\">\n                          <input type=\"checkbox\" name=\"active\" checked>\n                          <span>\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                          </span>\n                        </label>\n                      </div>\n                      <button type=\"submit\" class=\"btn-premium btn-save\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Add' : 'إضافة' %>\n                      </button>\n                    </form>\n                  </div>\n\n                  <div class=\"discounts-list\">\n                    <h2>\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Current Discounts' : 'الخصومات الحالية' %>\n                    </h2>\n                    <% if (typeof discounts !=='undefined' && discounts.length> 0) { %>\n                      <div class=\"discounts-table\">\n                        <% discounts.forEach(discount=> { %>\n                          <div class=\"discount-row\">\n                            <form action=\"/admin/discounts/<%= discount.id %>/edit\" method=\"POST\"\n                              class=\"edit-discount-form\">\n                              <div class=\"form-row\">\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' %>\n                                  </label>\n                                  <input type=\"text\" name=\"code\" value=\"<%= discount.code %>\" required>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %>\n                                  </label>\n                                  <select name=\"type\" required>\n                                    <option value=\"percent\" <%= discount.type==='percent' ? 'selected' : '' %>><%= typeof\n                                        lang !=='undefined' && lang==='en' ? 'Percentage' : 'نسبة مئوية' %>\n                                    </option>\n                                    <option value=\"fixed\" <%= discount.type==='fixed' ? 'selected' : '' %>><%= typeof lang\n                                        !=='undefined' && lang==='en' ? 'Fixed' : 'ثابت' %>\n                                    </option>\n                                  </select>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' %>\n                                  </label>\n                                  <input type=\"number\" name=\"value\" value=\"<%= discount.value %>\" step=\"0.01\" required>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Used' : 'مستخدم' %>\n                                  </label>\n                                  <input type=\"text\"\n                                    value=\"<%= discount.used_count %> / <%= discount.max_uses_total || '∞' %>\"\n                                    readonly>\n                                </div>\n                              </div>\n                              <div class=\"form-row\">\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Max Total' : 'الحد الأقصى' %>\n                                  </label>\n                                  <input type=\"number\" name=\"max_uses_total\"\n                                    value=\"<%= discount.max_uses_total || 0 %>\" min=\"0\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Max Per User' : 'لكل مستخدم' %>\n                                  </label>\n                                  <input type=\"number\" name=\"max_uses_per_user\"\n                                    value=\"<%= discount.max_uses_per_user || 1 %>\" min=\"1\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Starts' : 'يبدأ' %>\n                                  </label>\n                                  <input type=\"datetime-local\" name=\"starts_at\"\n                                    value=\"<%= discount.starts_at ? new Date(discount.starts_at).toISOString().slice(0, 16) : '' %>\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Ends' : 'ينتهي' %>\n                                  </label>\n                                  <input type=\"datetime-local\" name=\"ends_at\"\n                                    value=\"<%= discount.ends_at ? new Date(discount.ends_at).toISOString().slice(0, 16) : '' %>\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label class=\"checkbox-label\">\n                                    <input type=\"checkbox\" name=\"active\" <%= discount.active===1 ? 'checked' : '' %>>\n                                    <span>\n                                      <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                                    </span>\n                                  </label>\n                                </div>\n                                <div class=\"form-actions\">\n                                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' %>\n                                  </button>\n                                  <button type=\"button\" class=\"btn-premium btn-delete\"\n                                    onclick=\"deleteDiscount(<%= discount.id %>)\">\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' %>\n                                  </button>\n                                </div>\n                              </div>\n                            </form>\n                          </div>\n                          <% }); %>\n                      </div>\n                      <% } else { %>\n                        <p>\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'No discounts' : 'لا توجد خصومات' %>\n                        </p>\n                        <% } %>\n                  </div>\n\n                  <% } else if (typeof view !=='undefined' && view==='promo-codes' ) { %>\n                    <!-- Promo Codes Management -->\n                    <h1 class=\"admin-page-title\">\n                      <%= typeof lang !=='undefined' && lang==='en' ? 'Promo Codes Management' : 'إدارة أكواد الخصم' %>\n                    </h1>\n\n                    <div class=\"add-discount-card\">\n                      <h2>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Create New Promo Code' : 'إنشاء كود خصم جديد' %>\n                      </h2>\n                      <form id=\"promo-create-form\" class=\"discount-form\">\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_code\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' %> *\n                            </label>\n                            <input type=\"text\" id=\"promo_code\" name=\"code\" required\n                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'e.g., WELCOME2024' : 'مثال: WELCOME2024' %>\"\n                              class=\"admin-uppercase\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label for=\"promo_type\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %> *\n                            </label>\n                            <select id=\"promo_type\" name=\"type\" required onchange=\"togglePromoFields()\">\n                              <option value=\"WALLET_CREDIT\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Wallet Credit' : 'رصيد المحفظة' %>\n                              </option>\n                              <option value=\"FREE_PRODUCT\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Free Product' : 'منتج مجاني' %>\n                              </option>\n                            </select>\n                          </div>\n                        </div>\n                        <div class=\"form-row\" id=\"wallet-amount-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_amount\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Amount (JD)' : 'المبلغ (JD)' %> *\n                            </label>\n                            <input type=\"number\" id=\"promo_amount\" name=\"amountJD\" step=\"0.01\" min=\"0.01\"\n                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'e.g., 10.00' : 'مثال: 10.00' %>\">\n                          </div>\n                        </div>\n                        <div class=\"form-row\" id=\"product-row\" style=\"display: none;\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_product\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Product' : 'المنتج' %> *\n                            </label>\n                            <select id=\"promo_product\" name=\"productId\">\n                              <option value=\"\">\n                                <%= typeof lang !=='undefined' && lang==='en' ? '-- Select Product --'\n                                  : '-- اختر المنتج --' %>\n                              </option>\n                              <% if (typeof products !=='undefined' && products) { %>\n                                <% products.forEach(product=> { %>\n                                  <option value=\"<%= product.id %>\">\n                                    <%= typeof lang !=='undefined' && lang==='en' ? (product.name_en || product.name_ar)\n                                      : (product.name_ar || product.name_en) %>\n                                  </option>\n                                  <% }); %>\n                                    <% } %>\n                            </select>\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_max_uses\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Max Uses (0 = unlimited)'\n                                : 'الحد الأقصى للاستخدام (0 = غير محدود)' %>\n                            </label>\n                            <input type=\"number\" id=\"promo_max_uses\" name=\"maxUses\" min=\"0\" value=\"0\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label for=\"promo_expires\">\n                              <%= typeof lang !=='undefined' && lang==='en' ? 'Expires At (optional)'\n                                : 'ينتهي في (اختياري)' %>\n                            </label>\n                            <input type=\"datetime-local\" id=\"promo_expires\" name=\"expiresAt\">\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" id=\"promo_active\" name=\"isActive\" checked>\n                              <span>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' %>\n                              </span>\n                            </label>\n                          </div>\n                        </div>\n                        <button type=\"submit\" class=\"btn-premium btn-save\">\n                          <%= typeof lang !=='undefined' && lang==='en' ? 'Create Promo Code' : 'إنشاء كود الخصم' %>\n                        </button>\n                      </form>\n                    </div>\n\n                    <div class=\"discounts-list\">\n                      <h2>\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Existing Promo Codes' : 'أكواد الخصم الموجودة'\n                          %>\n                      </h2>\n                      <% if (typeof promoCodes !=='undefined' && promoCodes && promoCodes.length> 0) { %>\n                        <table class=\"admin-table\">\n                          <thead>\n                            <tr>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' %>\n                              </th>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' %>\n                              </th>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' %>\n                              </th>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Uses' : 'الاستخدامات' %>\n                              </th>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Status' : 'الحالة' %>\n                              </th>\n                              <th>\n                                <%= typeof lang !=='undefined' && lang==='en' ? 'Actions' : 'الإجراءات' %>\n                              </th>\n                            </tr>\n                          </thead>\n                          <tbody>\n                            <% promoCodes.forEach(promo=> { %>\n                              <tr>\n                                <td><strong>\n                                    <%= promo.code %>\n                                  </strong></td>\n                                <td>\n                                  <%= promo.type==='WALLET_CREDIT' ? (typeof lang !=='undefined' && lang==='en'\n                                    ? 'Wallet Credit' : 'رصيد المحفظة' ) : (typeof lang !=='undefined' && lang==='en'\n                                    ? 'Free Product' : 'منتج مجاني' ) %>\n                                </td>\n                                <td>\n                                  <% if (promo.type==='WALLET_CREDIT' ) { %>\n                                    <%= promo.amountJD ? promo.amountJD.toFixed(2) + ' JD' : '—' %>\n                                      <% } else { %>\n                                        <%= promo.product ? (typeof lang !=='undefined' && lang==='en' ?\n                                          (promo.product.name_en || promo.product.name_ar) : (promo.product.name_ar ||\n                                          promo.product.name_en)) : '—' %>\n                                          <% } %>\n                                </td>\n                                <td>\n                                  <%= promo.usesCount || 0 %> / <%= promo.maxUses> 0 ? promo.maxUses : '∞' %>\n                                </td>\n                                <td>\n                                  <span class=\"badge badge-<%= promo.isActive === 1 ? 'active' : 'inactive' %>\">\n                                    <%= promo.isActive===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Active'\n                                      : 'نشط' ) : (typeof lang !=='undefined' && lang==='en' ? 'Inactive' : 'غير نشط' )\n                                      %>\n                                  </span>\n                                </td>\n                                <td>\n                                  <button onclick=\"togglePromo(<%= promo.id %>, <%= promo.isActive === 1 ? 0 : 1 %>)\"\n                                    class=\"btn-premium btn-small\">\n                                    <%= promo.isActive===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Deactivate'\n                                      : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Activate' : 'تفعيل' )\n                                      %>\n                                  </button>\n                                  <button onclick=\"deletePromo(<%= promo.id %>)\"\n                                    class=\"btn-premium btn-small btn-delete\">\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' %>\n                                  </button>\n                                </td>\n                              </tr>\n                              <% }); %>\n                          </tbody>\n                        </table>\n                        <% } else { %>\n                          <p>\n                            <%= typeof lang !=='undefined' && lang==='en' ? 'No promo codes found.'\n                              : 'لا توجد أكواد خصم.' %>\n                          </p>\n                          <% } %>\n                    </div>\n\n                    <% } else if (typeof view !=='undefined' && view==='tickets' ) { %>\n                      <!-- Tickets Management -->\n                      <h1 class=\"admin-page-title\">\n                        <%= typeof lang !=='undefined' && lang==='en' ? 'Support Tickets' : 'إدارة التذاكر' %>\n                      </h1>\n\n                      <% if (typeof success !=='undefined' && success) { %>\n                        <div class=\"success-message\">\n                          <%= decodeURIComponent(success) %>\n                        </div>\n                        <% } %>\n                          <% if (typeof error !=='undefined' && error) { %>\n                            <div class=\"error-message\">\n                              <%= decodeURIComponent(error) %>\n                            </div>\n                            <% } %>\n\n                              <div class=\"admin-filters\">\n                                <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                  <input type=\"hidden\" name=\"view\" value=\"tickets\">\n                                  <select name=\"status\" class=\"status-filter\">\n                                    <option value=\"\">\n                                      <%= typeof lang !=='undefined' && lang==='en' ? 'All Statuses' : 'جميع الحالات' %>\n                                    </option>\n                                    <option value=\"Open\" <%= typeof statusFilter !=='undefined' && statusFilter==='Open'\n                                      ? 'selected' : '' %>><%= typeof lang !=='undefined' && lang==='en' ? 'Open'\n                                        : 'مفتوح' %>\n                                    </option>\n                                    <option value=\"In Progress\" <%= typeof statusFilter !=='undefined' &&\n                                      statusFilter==='In Progress' ? 'selected' : '' %>><%= typeof lang !=='undefined' &&\n                                        lang==='en' ? 'In Progress' : 'قيد المعالجة' %>\n                                    </option>\n                                    <option value=\"Closed\" <%= typeof statusFilter !=='undefined' &&\n                                      statusFilter==='Closed' ? 'selected' : '' %>><%= typeof lang !=='undefined' &&\n                                        lang==='en' ? 'Closed' : 'مغلق' %>\n                                    </option>\n                                  </select>\n                                  <button type=\"submit\" class=\"btn-filter\">\n                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Filter' : 'بحث' %>\n                                  </button>\n                                </form>\n                              </div>\n\n                              <% if (typeof tickets !=='undefined' && tickets.length> 0) { %>\n                                <div class=\"tickets-admin-list\">\n                                  <% tickets.forEach(ticket=> { %>\n                                    <div class=\"ticket-admin-card\">\n                                      <div class=\"ticket-admin-header\">\n                                        <div>\n                                          <h3>\n                                            <%= ticket.subject %>\n                                          </h3>\n                                          <p class=\"ticket-user\">\n                                            <%= ticket.user_name || 'Anonymous' %> (<%= typeof ticket.contact_email\n                                                !=='undefined' ? ticket.contact_email : ticket.user_email %>)\n                                          </p>\n                                        </div>\n                                        <span\n                                          class=\"ticket-status status-<%= ticket.status.toLowerCase().replace(/\\s+/g, '-') %>\">\n                                          <%= ticket.status %>\n                                        </span>\n                                      </div>\n                                      <div class=\"ticket-admin-body\">\n                                        <!-- Message Thread -->\n                                        <div class=\"ticket-thread\">\n                                          <% if (typeof ticket.messages !=='undefined' && ticket.messages.length> 0) {\n                                            %>\n                                            <% ticket.messages.forEach(msg=> { %>\n                                              <div\n                                                class=\"ticket-message-item <%= msg.sender_type === 'admin' ? 'admin-message' : 'user-message' %>\">\n                                                <div class=\"message-header\">\n                                                  <strong>\n                                                    <%= msg.sender_name || (msg.sender_type==='admin' ? 'Admin' : 'User'\n                                                      ) %>\n                                                  </strong>\n                                                  <span class=\"message-date\">\n                                                    <%= new Date(msg.created_at).toLocaleString() %>\n                                                  </span>\n                                                </div>\n                                                <p class=\"message-content\">\n                                                  <%= msg.message %>\n                                                </p>\n                                              </div>\n                                              <% }); %>\n                                                <% } else { %>\n                                                  <p class=\"ticket-message\">\n                                                    <%= typeof lang !=='undefined' && lang==='en' ? 'No messages yet'\n                                                      : 'لا توجد رسائل بعد' %>\n                                                  </p>\n                                                  <% } %>\n                                        </div>\n\n                                        <!-- Reply Form -->\n                                        <div class=\"ticket-admin-actions\">\n                                          <form class=\"ticket-reply-form\"\n                                            action=\"/admin/tickets/<%= ticket.id %>/reply\" method=\"POST\"\n                                            onsubmit=\"return true;\">\n                                            <textarea name=\"message\"\n                                              placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Your reply...' : 'ردك...' %>\"\n                                              rows=\"3\" required></textarea>\n                                            <div class=\"ticket-actions-row\">\n                                              <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                <%= typeof lang !=='undefined' && lang==='en' ? 'Send Reply'\n                                                  : 'إرسال الرد' %>\n                                              </button>\n                                              <select onchange=\"updateTicketStatus(<%= ticket.id %>, this.value)\"\n                                                class=\"admin-select status-select\">\n                                                <option value=\"Open\" <%= ticket.status==='Open' ? 'selected' : '' %>>\n                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Open' : 'مفتوح' %>\n                                                </option>\n                                                <option value=\"In Progress\" <%= ticket.status==='In Progress'\n                                                  ? 'selected' : '' %>><%= typeof lang !=='undefined' && lang==='en'\n                                                    ? 'In Progress' : 'قيد المعالجة' %>\n                                                </option>\n                                                <option value=\"Closed\" <%= ticket.status==='Closed' ? 'selected' : '' %>>\n                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Closed' : 'مغلق' %>\n                                                </option>\n                                              </select>\n                                            </div>\n                                          </form>\n                                        </div>\n                                        <div class=\"ticket-admin-footer\">\n                                          <p class=\"ticket-date\">\n                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Created:' : 'تاريخ الإنشاء:'\n                                              %>\n                                              <%= new Date(ticket.created_at).toLocaleDateString() %>\n                                          </p>\n                                          <form action=\"/admin/tickets/<%= ticket.id %>/delete\" method=\"POST\"\n                                            class=\"admin-inline\"\n                                            onsubmit=\"return confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this ticket?' : 'هل أنت متأكد من حذف هذه التذكرة؟' %>');\">\n                                            <button type=\"submit\" class=\"btn-premium btn-delete\">\n                                              <%= typeof lang !=='undefined' && lang==='en' ? 'Delete Ticket'\n                                                : 'حذف التذكرة' %>\n                                            </button>\n                                          </form>\n                                        </div>\n                                      </div>\n                                    </div>\n                                    <% }); %>\n                                </div>\n                                <% } else { %>\n                                  <div class=\"no-tickets\">\n                                    <p>\n                                      <%= typeof lang !=='undefined' && lang==='en' ? 'No tickets' : 'لا توجد تذاكر' %>\n                                    </p>\n                                  </div>\n                                  <% } %>\n\n                                    <% } else if (typeof view !=='undefined' && view==='email-requests' ) { %>\n                                      <!-- Email Requests Management -->\n                                      <h1 class=\"admin-page-title\">\n                                        <%= typeof lang !=='undefined' && lang==='en' ? 'Email Requests'\n                                          : 'طلبات البريد الإلكتروني' %>\n                                      </h1>\n\n                                      <div class=\"admin-filters\">\n                                        <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                          <input type=\"hidden\" name=\"view\" value=\"email-requests\">\n                                          <select name=\"status\" class=\"status-filter\">\n                                            <option value=\"\">\n                                              <%= typeof lang !=='undefined' && lang==='en' ? 'All Statuses'\n                                                : 'جميع الحالات' %>\n                                            </option>\n                                            <option value=\"Pending\" <%= typeof statusFilter !=='undefined' &&\n                                              statusFilter==='Pending' ? 'selected' : '' %>><%= typeof lang\n                                                !=='undefined' && lang==='en' ? 'Pending' : 'قيد الانتظار' %>\n                                            </option>\n                                            <option value=\"Responded\" <%= typeof statusFilter !=='undefined' &&\n                                              statusFilter==='Responded' ? 'selected' : '' %>><%= typeof lang\n                                                !=='undefined' && lang==='en' ? 'Responded' : 'تم الرد' %>\n                                            </option>\n                                            <option value=\"Closed\" <%= typeof statusFilter !=='undefined' &&\n                                              statusFilter==='Closed' ? 'selected' : '' %>><%= typeof lang !=='undefined'\n                                                && lang==='en' ? 'Closed' : 'مغلق' %>\n                                            </option>\n                                          </select>\n                                          <button type=\"submit\" class=\"btn-filter\">\n                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Filter' : 'بحث' %>\n                                          </button>\n                                        </form>\n                                      </div>\n\n                                      <% if (typeof emailRequests !=='undefined' && emailRequests.length> 0) { %>\n                                        <div class=\"email-requests-list\">\n                                          <% emailRequests.forEach(request=> { %>\n                                            <div class=\"email-request-admin-card\">\n                                              <div class=\"email-request-admin-header\">\n                                                <div>\n                                                  <h3>\n                                                    <%= request.subject %>\n                                                  </h3>\n                                                  <p class=\"email-request-user\">\n                                                    <%= request.email %>\n                                                  </p>\n                                                  <p class=\"email-request-date\">\n                                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Date:' : 'التاريخ:'\n                                                      %>\n                                                      <%= new Date(request.created_at).toLocaleString() %>\n                                                  </p>\n                                                </div>\n                                                <span class=\"badge badge-<%= request.status.toLowerCase() %>\">\n                                                  <%= request.status %>\n                                                </span>\n                                              </div>\n                                              <div class=\"email-request-admin-body\">\n                                                <div class=\"email-request-inquiry\">\n                                                  <h4>\n                                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Inquiry:'\n                                                      : 'الاستفسار:' %>\n                                                  </h4>\n                                                  <p>\n                                                    <%= request.inquiry %>\n                                                  </p>\n                                                </div>\n\n                                                <% if (request.admin_notes) { %>\n                                                  <div class=\"email-request-notes\">\n                                                    <h4>\n                                                      <%= typeof lang !=='undefined' && lang==='en' ? 'Admin Notes:'\n                                                        : 'ملاحظات الأدمن:' %>\n                                                    </h4>\n                                                    <p>\n                                                      <%= request.admin_notes %>\n                                                    </p>\n                                                  </div>\n                                                  <% } %>\n\n                                                    <div class=\"email-request-actions\">\n                                                      <form class=\"email-request-form admin-mt-3\"\n                                                        onsubmit=\"event.preventDefault(); updateEmailRequestStatus(<%= request.id %>, this);\">\n                                                        <div class=\"form-group\">\n                                                          <label for=\"admin_notes_<%= request.id %>\">\n                                                            <%= typeof lang !=='undefined' && lang==='en'\n                                                              ? 'Admin Notes (optional)' : 'ملاحظات الأدمن (اختياري)' %>\n                                                          </label>\n                                                          <textarea id=\"admin_notes_<%= request.id %>\"\n                                                            name=\"admin_notes\" rows=\"3\"\n                                                            placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Add notes about this request...' : 'أضف ملاحظات حول هذا الطلب...' %>\"><%= request.admin_notes || '' %></textarea>\n                                                        </div>\n                                                        <div class=\"form-group\">\n                                                          <label for=\"status_<%= request.id %>\">\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Status'\n                                                              : 'الحالة' %>\n                                                          </label>\n                                                          <select id=\"status_<%= request.id %>\" name=\"status\" required>\n                                                            <option value=\"Pending\" <%= request.status==='Pending'\n                                                              ? 'selected' : '' %>><%= typeof lang !=='undefined' &&\n                                                                lang==='en' ? 'Pending' : 'قيد الانتظار' %>\n                                                            </option>\n                                                            <option value=\"Responded\" <%= request.status==='Responded'\n                                                              ? 'selected' : '' %>><%= typeof lang !=='undefined' &&\n                                                                lang==='en' ? 'Responded' : 'تم الرد' %>\n                                                            </option>\n                                                            <option value=\"Closed\" <%= request.status==='Closed'\n                                                              ? 'selected' : '' %>><%= typeof lang !=='undefined' &&\n                                                                lang==='en' ? 'Closed' : 'مغلق' %>\n                                                            </option>\n                                                          </select>\n                                                        </div>\n                                                        <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                          <%= typeof lang !=='undefined' && lang==='en' ? 'Update Status'\n                                                            : 'تحديث الحالة' %>\n                                                        </button>\n                                                        <a href=\"mailto:<%= request.email %>?subject=Re: <%= encodeURIComponent(request.subject) %>\"\n                                                          class=\"btn-premium btn-save\" target=\"_blank\">\n                                                          <%= typeof lang !=='undefined' && lang==='en'\n                                                            ? 'Reply via Email' : 'الرد عبر البريد' %>\n                                                        </a>\n                                                      </form>\n                                                    </div>\n                                              </div>\n                                            </div>\n                                            <% }); %>\n                                        </div>\n                                        <% } else { %>\n                                          <div class=\"no-email-requests\">\n                                            <p>\n                                              <%= typeof lang !=='undefined' && lang==='en' ? 'No email requests'\n                                                : 'لا توجد طلبات بريد إلكتروني' %>\n                                            </p>\n                                          </div>\n                                          <% } %>\n\n                                            <% } else if (typeof view !=='undefined' && view==='policies' ) { %>\n                                              <!-- Policies Management -->\n                                              <h1 class=\"admin-page-title\">\n                                                <%= typeof lang !=='undefined' && lang==='en' ? 'Policies Management'\n                                                  : 'إدارة السياسات' %>\n                                              </h1>\n\n                                              <div class=\"add-product-card admin-mb-5\">\n                                                <h2>\n                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Add New Policy'\n                                                    : 'إضافة سياسة جديدة' %>\n                                                </h2>\n                                                <form action=\"/admin/policies/add\" method=\"POST\" class=\"product-form\">\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_key\">\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Key (unique identifier)' : 'المفتاح (معرف فريد)' %>\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_key\" name=\"key\"\n                                                        pattern=\"[a-z0-9_-]+\"\n                                                        placeholder=\"e.g., refund, delivery, warranty\">\n                                                      <small>\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Optional: Unique key for this policy (lowercase, numbers, hyphens, underscores)'\n                                                          : 'اختياري: مفتاح فريد لهذه السياسة (أحرف صغيرة، أرقام، شرطات، شرطات سفلية)'\n                                                          %>\n                                                      </small>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_slug\">\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Slug (URL identifier)' : 'المعرف (معرف الرابط)' %>\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_slug\" name=\"slug\"\n                                                        pattern=\"[a-z0-9-]+\" placeholder=\"e.g., shipping-policy\">\n                                                      <small>\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Optional: Used in URL: /policy/[slug]'\n                                                          : 'اختياري: يُستخدم في الرابط: /policy/[slug]' %>\n                                                      </small>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label class=\"checkbox-label\">\n                                                        <input type=\"checkbox\" name=\"active\" checked>\n                                                        <span>\n                                                          <%= typeof lang !=='undefined' && lang==='en' ? 'Active'\n                                                            : 'نشط' %>\n                                                        </span>\n                                                      </label>\n                                                    </div>\n                                                  </div>\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_title_ar\">\n                                                        <%= typeof lang !=='undefined' && lang==='en' ? 'Title (Arabic)'\n                                                          : 'العنوان (عربي)' %> *\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_title_ar\" name=\"title_ar\" required>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_title_en\">\n                                                        <%= typeof lang !=='undefined' && lang==='en' ? 'Title (English)'\n                                                          : 'العنوان (إنجليزي)' %> *\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_title_en\" name=\"title_en\" required>\n                                                    </div>\n                                                  </div>\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_content_ar\">\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Content (Arabic)' : 'المحتوى (عربي)' %>\n                                                      </label>\n                                                      <textarea id=\"policy_content_ar\" name=\"content_ar\"\n                                                        rows=\"8\"></textarea>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_content_en\">\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Content (English)' : 'المحتوى (إنجليزي)' %>\n                                                      </label>\n                                                      <textarea id=\"policy_content_en\" name=\"content_en\"\n                                                        rows=\"8\"></textarea>\n                                                    </div>\n                                                  </div>\n                                                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                    <%= typeof lang !=='undefined' && lang==='en' ? 'Add Policy'\n                                                      : 'إضافة السياسة' %>\n                                                  </button>\n                                                </form>\n                                              </div>\n\n                                              <% if (typeof policies !=='undefined' && policies && policies.length> 0) {\n                                                %>\n                                                <div class=\"policies-list\">\n                                                  <% policies.forEach(policy=> { %>\n                                                    <div class=\"policy-admin-item admin-mb-4\">\n                                                      <form action=\"/admin/policies/<%= policy.id %>/update\"\n                                                        method=\"POST\" class=\"policy-edit-form\">\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              <%= typeof lang !=='undefined' && lang==='en' ? 'Slug'\n                                                                : 'المعرف' %>\n                                                            </label>\n                                                            <input type=\"text\" value=\"<%= policy.slug %>\" readonly\n                                                              class=\"admin-readonly\">\n                                                            <small>\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'URL identifier (cannot be changed)'\n                                                                : 'معرف الرابط (لا يمكن تغييره)' %>\n                                                            </small>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label class=\"checkbox-label\">\n                                                              <input type=\"checkbox\" name=\"active\" <%= policy.active===1\n                                                                ? 'checked' : '' %>>\n                                                              <span>\n                                                                <%= typeof lang !=='undefined' && lang==='en' ? 'Active'\n                                                                  : 'نشط' %>\n                                                              </span>\n                                                            </label>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'Title (Arabic)' : 'العنوان (عربي)' %>\n                                                            </label>\n                                                            <input type=\"text\" name=\"title_ar\"\n                                                              value=\"<%= policy.title_ar || '' %>\" required>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'Title (English)' : 'العنوان (إنجليزي)' %>\n                                                            </label>\n                                                            <input type=\"text\" name=\"title_en\"\n                                                              value=\"<%= policy.title_en || '' %>\" required>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'Content (Arabic)' : 'المحتوى (عربي)' %>\n                                                            </label>\n                                                            <textarea name=\"content_ar\"\n                                                              rows=\"12\"><%= policy.content_ar || '' %></textarea>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'Content (English)' : 'المحتوى (إنجليزي)' %>\n                                                            </label>\n                                                            <textarea name=\"content_en\"\n                                                              rows=\"12\"><%= policy.content_en || '' %></textarea>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-actions admin-flex admin-mt-3\"\n                                                          style=\"gap: 1rem;\">\n                                                          <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Save Policy'\n                                                              : 'حفظ السياسة' %>\n                                                          </button>\n                                                          <a href=\"/policy/<%= policy.slug %>\" target=\"_blank\"\n                                                            class=\"btn-premium btn-secondary\">\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'View Page'\n                                                              : 'عرض الصفحة' %>\n                                                          </a>\n                                                          <button type=\"button\" class=\"btn-premium btn-delete\"\n                                                            onclick=\"deletePolicy(<%= policy.id %>)\">\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Delete'\n                                                              : 'حذف' %>\n                                                          </button>\n                                                        </div>\n                                                      </form>\n                                                    </div>\n                                                    <% }); %>\n                                                </div>\n                                                <% } else { %>\n                                                  <p>\n                                                    <%= typeof lang !=='undefined' && lang==='en' ? 'No policies found.'\n                                                      : 'لا توجد سياسات.' %>\n                                                  </p>\n                                                  <% } %>\n\n                                                    <% } else if (typeof view !=='undefined' && view==='pages' ) { %>\n                                                      <!-- About Us Editor -->\n                                                      <h1 class=\"admin-page-title\">\n                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                          ? 'Edit About Us Page' : 'تعديل صفحة من نحن' %>\n                                                      </h1>\n\n                                                      <div class=\"about-editor\">\n                                                        <form action=\"/admin/about/save\" method=\"POST\"\n                                                          class=\"about-form\">\n                                                          <div class=\"form-row\">\n                                                            <div class=\"form-group\">\n                                                              <label for=\"title_ar\">\n                                                                <%= typeof lang !=='undefined' && lang==='en'\n                                                                  ? 'Title (Arabic)' : 'العنوان (عربي)' %>\n                                                              </label>\n                                                              <input type=\"text\" id=\"title_ar\" name=\"title_ar\"\n                                                                value=\"<%= typeof page !== 'undefined' && page ? page.title_ar : '' %>\"\n                                                                required>\n                                                            </div>\n                                                            <div class=\"form-group\">\n                                                              <label for=\"title_en\">\n                                                                <%= typeof lang !=='undefined' && lang==='en'\n                                                                  ? 'Title (English)' : 'العنوان (إنجليزي)' %>\n                                                              </label>\n                                                              <input type=\"text\" id=\"title_en\" name=\"title_en\"\n                                                                value=\"<%= typeof page !== 'undefined' && page ? page.title_en : '' %>\"\n                                                                required>\n                                                            </div>\n                                                          </div>\n                                                          <div class=\"form-row\">\n                                                            <div class=\"form-group\">\n                                                              <label for=\"content_ar\">\n                                                                <%= typeof lang !=='undefined' && lang==='en'\n                                                                  ? 'Content (Arabic)' : 'المحتوى (عربي)' %>\n                                                              </label>\n                                                              <textarea id=\"content_ar\" name=\"content_ar\" rows=\"10\"\n                                                                required><%= typeof page !== 'undefined' && page ? page.content_ar : '' %></textarea>\n                                                            </div>\n                                                            <div class=\"form-group\">\n                                                              <label for=\"content_en\">\n                                                                <%= typeof lang !=='undefined' && lang==='en'\n                                                                  ? 'Content (English)' : 'المحتوى (إنجليزي)' %>\n                                                              </label>\n                                                              <textarea id=\"content_en\" name=\"content_en\" rows=\"10\"\n                                                                required><%= typeof page !== 'undefined' && page ? page.content_en : '' %></textarea>\n                                                            </div>\n                                                          </div>\n                                                          <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Save'\n                                                              : 'حفظ' %>\n                                                          </button>\n                                                        </form>\n                                                      </div>\n\n                                                      <% } else if (typeof view !=='undefined' && view==='admin-users' )\n                                                        { %>\n                                                        <!-- Admin Users Management -->\n                                                        <h1 class=\"admin-page-title\">\n                                                          <%= typeof lang !=='undefined' && lang==='en'\n                                                            ? 'Admin Users Management' : 'إدارة المدراء' %>\n                                                        </h1>\n\n                                                        <div class=\"add-admin-card\">\n                                                          <h2>\n                                                            <%= typeof lang !=='undefined' && lang==='en'\n                                                              ? 'Add New Admin' : 'إضافة مدير جديد' %>\n                                                          </h2>\n                                                          <form action=\"/admin/admin-users/add\" method=\"POST\"\n                                                            class=\"admin-user-form\">\n                                                            <div class=\"form-row\">\n                                                              <div class=\"form-group\">\n                                                                <label for=\"username\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Username' : 'اسم المستخدم' %>\n                                                                </label>\n                                                                <input type=\"text\" id=\"username\" name=\"username\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"email\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Email'\n                                                                    : 'البريد الإلكتروني' %>\n                                                                </label>\n                                                                <input type=\"email\" id=\"email\" name=\"email\" required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"password\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Password' : 'كلمة المرور' %>\n                                                                </label>\n                                                                <input type=\"password\" id=\"password\" name=\"password\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"role\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Role'\n                                                                    : 'الدور' %>\n                                                                </label>\n                                                                <select id=\"role\" name=\"role\" required>\n                                                                  <option value=\"superadmin\">Superadmin</option>\n                                                                  <option value=\"manager\">Manager</option>\n                                                                  <option value=\"orders\">Orders</option>\n                                                                  <option value=\"products\">Products</option>\n                                                                  <option value=\"support\">Support</option>\n                                                                  <option value=\"discounts\">Discounts</option>\n                                                                </select>\n                                                              </div>\n                                                            </div>\n                                                            <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                              <%= typeof lang !=='undefined' && lang==='en' ? 'Add'\n                                                                : 'إضافة' %>\n                                                            </button>\n                                                          </form>\n                                                        </div>\n\n                                                        <div class=\"admin-users-list\">\n                                                          <h2>\n                                                            <%= typeof lang !=='undefined' && lang==='en' ? 'Admin Users'\n                                                              : 'المدراء' %>\n                                                          </h2>\n                                                          <% if (typeof adminUsers !=='undefined' && adminUsers.length>\n                                                            0) { %>\n                                                            <div class=\"admin-users-table\">\n                                                              <table>\n                                                                <thead>\n                                                                  <tr>\n                                                                    <th>\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Username' : 'اسم المستخدم' %>\n                                                                    </th>\n                                                                    <th>\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Email' : 'البريد' %>\n                                                                    </th>\n                                                                    <th>\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Role' : 'الدور' %>\n                                                                    </th>\n                                                                    <th>\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Status' : 'الحالة' %>\n                                                                    </th>\n                                                                    <th>\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Actions' : 'إجراءات' %>\n                                                                    </th>\n                                                                  </tr>\n                                                                </thead>\n                                                                <tbody>\n                                                                  <% adminUsers.forEach(admin=> { %>\n                                                                    <tr>\n                                                                      <td>\n                                                                        <%= admin.username %>\n                                                                      </td>\n                                                                      <td>\n                                                                        <%= admin.email %>\n                                                                      </td>\n                                                                      <td>\n                                                                        <%= admin.role %>\n                                                                      </td>\n                                                                      <td>\n                                                                        <span\n                                                                          class=\"status-badge <%= admin.is_active ? 'status-active' : 'status-inactive' %>\">\n                                                                          <%= admin.is_active ? (typeof lang\n                                                                            !=='undefined' && lang==='en' ? 'Active'\n                                                                            : 'نشط' ) : (typeof lang !=='undefined' &&\n                                                                            lang==='en' ? 'Inactive' : 'غير نشط' ) %>\n                                                                        </span>\n                                                                      </td>\n                                                                      <td>\n                                                                        <button\n                                                                          onclick=\"toggleAdminStatus(<%= admin.id %>)\"\n                                                                          class=\"btn-premium btn-toggle\">\n                                                                          <%= admin.is_active ? (typeof lang\n                                                                            !=='undefined' && lang==='en' ? 'Deactivate'\n                                                                            : 'تعطيل' ) : (typeof lang !=='undefined' &&\n                                                                            lang==='en' ? 'Activate' : 'تفعيل' ) %>\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"changeAdminUsername(<%= admin.id %>, '<%= (admin.username || '').replace(/'/g, \"\n                                                                          \\\\'\") %>')\" class=\"btn-premium btn-secondary\">\n                                                                          <%= typeof lang !=='undefined' && lang==='en'\n                                                                            ? 'Change Username' : 'تغيير اسم المستخدم'\n                                                                            %>\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"changeAdminPassword(<%= admin.id %>)\"\n                                                                          class=\"btn-premium btn-save\">\n                                                                          <%= typeof lang !=='undefined' && lang==='en'\n                                                                            ? 'Change Password' : 'تغيير كلمة المرور' %>\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"resetAdminPassword(<%= admin.id %>)\"\n                                                                          class=\"btn-premium btn-secondary\">\n                                                                          <%= typeof lang !=='undefined' && lang==='en'\n                                                                            ? 'Reset Password'\n                                                                            : 'إعادة تعيين كلمة المرور' %>\n                                                                        </button>\n                                                                        <% if (typeof adminId !=='undefined' && adminId\n                                                                          && admin.id !==adminId) { %>\n                                                                          <button\n                                                                            onclick=\"deleteAdmin(<%= admin.id %>, '<%= (admin.username || '').replace(/'/g, \"\n                                                                            \\\\'\") %>')\" class=\"btn-premium btn-delete\">\n                                                                            <%= typeof lang !=='undefined' && lang==='en'\n                                                                              ? 'Delete' : 'حذف' %>\n                                                                          </button>\n                                                                          <% } %>\n                                                                      </td>\n                                                                    </tr>\n                                                                    <% }); %>\n                                                                </tbody>\n                                                              </table>\n                                                            </div>\n                                                            <% } else { %>\n                                                              <p>\n                                                                <%= typeof lang !=='undefined' && lang==='en'\n                                                                  ? 'No admin users' : 'لا يوجد مدراء' %>\n                                                              </p>\n                                                              <% } %>\n                                                        </div>\n\n                                                        <% } else if (typeof view !=='undefined' && view==='products' )\n                                                          { %>\n                                                          <h2 class=\"section-title\">\n                                                            <%= typeof lang !=='undefined' && lang==='en'\n                                                              ? 'Product Management' : 'إدارة المنتجات' %>\n                                                          </h2>\n                                                          <div class=\"admin-form-card\">\n                                                            <form action=\"/admin/products/add\" method=\"POST\"\n                                                              class=\"admin-form-grid\">\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Product Name' : 'اسم المنتج' %>\n                                                                </label>\n                                                                <input type=\"text\" name=\"name\" class=\"admin-input\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en' ? 'Price'\n                                                                    : 'السعر' %>\n                                                                </label>\n                                                                <input type=\"number\" name=\"price\" class=\"admin-input\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Category' : 'الفئة' %>\n                                                                </label>\n                                                                <select name=\"category\" class=\"admin-select\">\n                                                                  <option value=\"games\">Games</option>\n                                                                  <option value=\"cards\">Cards</option>\n                                                                  <option value=\"services\">Services</option>\n                                                                </select>\n                                                              </div>\n                                                              <div class=\"form-group full-width\">\n                                                                <button type=\"submit\" class=\"admin-btn btn-primary\">\n                                                                  <i class=\"fas fa-plus\"></i>\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Add Product' : 'إضافة منتج' %>\n                                                                </button>\n                                                              </div>\n                                                            </form>\n                                                          </div>\n\n                                                          <div class=\"table-responsive-wrapper mt-4\">\n                                                            <table class=\"admin-table\">\n                                                              <thead>\n                                                                <tr>\n                                                                  <th>\n                                                                    <%= typeof lang !=='undefined' && lang==='en'\n                                                                      ? 'Name' : 'الاسم' %>\n                                                                  </th>\n                                                                  <th>\n                                                                    <%= typeof lang !=='undefined' && lang==='en'\n                                                                      ? 'Category' : 'الفئة' %>\n                                                                  </th>\n                                                                  <th>\n                                                                    <%= typeof lang !=='undefined' && lang==='en'\n                                                                      ? 'Price' : 'السعر' %>\n                                                                  </th>\n                                                                  <th>\n                                                                    <%= typeof lang !=='undefined' && lang==='en'\n                                                                      ? 'Status' : 'الحالة' %>\n                                                                  </th>\n                                                                  <th>\n                                                                    <%= typeof lang !=='undefined' && lang==='en'\n                                                                      ? 'Actions' : 'الإجراءات' %>\n                                                                  </th>\n                                                                </tr>\n                                                              </thead>\n                                                              <tbody>\n                                                                <% if (products && products.length> 0) { %>\n                                                                  <% products.forEach(product=> { %>\n                                                                    <tr>\n                                                                      <td>\n                                                                        <%= product.name %>\n                                                                      </td>\n                                                                      <td><span class=\"badge badge-outline-cyan\">\n                                                                          <%= product.category %>\n                                                                        </span></td>\n                                                                      <td class=\"price-cell\">\n                                                                        <%= product.price %>\n                                                                      </td>\n                                                                      <td>\n                                                                        <span\n                                                                          class=\"badge badge-<%= product.stock > 0 ? 'success' : 'danger' %>\">\n                                                                          <%= product.stock> 0 ? 'In Stock' : 'Out of\n                                                                            Stock' %>\n                                                                        </span>\n                                                                      </td>\n                                                                      <td>\n                                                                        <div class=\"table-actions\">\n                                                                          <button class=\"btn-action btn-sm\"\n                                                                            onclick=\"editProduct('<%= product.id %>')\">\n                                                                            <i class=\"fas fa-edit\"></i>\n                                                                          </button>\n                                                                          <button class=\"btn-action btn-sm btn-danger\"\n                                                                            onclick=\"deleteProduct('<%= product.id %>')\">\n                                                                            <i class=\"fas fa-trash\"></i>\n                                                                          </button>\n                                                                        </div>\n                                                                      </td>\n                                                                    </tr>\n                                                                    <% }) %>\n                                                                      <% } %>\n                                                              </tbody>\n                                                            </table>\n                                                          </div>\n                                                          <% } else if (typeof view !=='undefined' && view==='users' ) {\n                                                            %>\n                                                            <!-- Users Management -->\n                                                            <h1 class=\"admin-page-title\">\n                                                              <%= typeof lang !=='undefined' && lang==='en'\n                                                                ? 'Users Management' : 'إدارة المستخدمين' %>\n                                                            </h1>\n\n                                                            <div class=\"admin-filters\">\n                                                              <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                                                <input type=\"hidden\" name=\"view\" value=\"users\">\n                                                                <input type=\"text\" name=\"q\"\n                                                                  placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' %>\"\n                                                                  value=\"<%= typeof search !== 'undefined' ? search : '' %>\"\n                                                                  class=\"search-input\">\n                                                                <button type=\"submit\" class=\"btn-filter\">\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'Search' : 'بحث' %>\n                                                                </button>\n                                                              </form>\n                                                            </div>\n\n                                                            <% if (typeof users !=='undefined' && users.length> 0) { %>\n                                                              <div class=\"table-responsive-wrapper\">\n                                                                <table class=\"admin-table\">\n                                                                  <thead>\n                                                                    <tr>\n                                                                      <th class=\"admin-min-w-60\">ID</th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Name' : 'الاسم' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-180\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Email' : 'البريد' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Phone' : 'الهاتف' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-100\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Wallet Balance' : 'رصيد المحفظة' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Status' : 'الحالة' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Created' : 'تاريخ الإنشاء' %>\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-350\">\n                                                                        <%= typeof lang !=='undefined' && lang==='en'\n                                                                          ? 'Actions' : 'الإجراءات' %>\n                                                                      </th>\n                                                                    </tr>\n                                                                  </thead>\n                                                                  <tbody>\n                                                                    <% users.forEach(user=> { %>\n                                                                      <tr>\n                                                                        <td>\n                                                                          <%= user.id %>\n                                                                        </td>\n                                                                        <td>\n                                                                          <%= user.name || '—' %>\n                                                                        </td>\n                                                                        <td>\n                                                                          <%= user.email || '—' %>\n                                                                        </td>\n                                                                        <td>\n                                                                          <%= user.phone || '—' %>\n                                                                        </td>\n                                                                        <td>\n                                                                          <strong class=\"admin-text-success\">\n                                                                            <%= typeof user.store_credit !=='undefined' ?\n                                                                              parseFloat(user.store_credit ||\n                                                                              0).toFixed(2) : '0.00' %> JD\n                                                                          </strong>\n                                                                        </td>\n                                                                        <td>\n                                                                          <span\n                                                                            class=\"badge badge-<%= user.is_banned ? 'danger' : (user.is_verified ? 'success' : 'secondary') %>\">\n                                                                            <% if (user.is_banned) { %>\n                                                                              <%= typeof lang !=='undefined' &&\n                                                                                lang==='en' ? 'Banned' : 'محظور' %>\n                                                                                <% } else if (user.is_verified) { %>\n                                                                                  <%= typeof lang !=='undefined' &&\n                                                                                    lang==='en' ? 'Verified' : 'موثق' %>\n                                                                                    <% } else { %>\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en' ? 'Unverified'\n                                                                                        : 'غير موثق' %>\n                                                                                        <% } %>\n                                                                          </span>\n                                                                        </td>\n                                                                        <td>\n                                                                          <%# Check if payment proof exists - This\n                                                                            would need to be passed from server, but for\n                                                                            now we'll show a link %>\n                                                                            <%= new\n                                                                              Date(user.created_at).toLocaleDateString()\n                                                                              %>\n                                                                        </td>\n                                                                        <td>\n                                                                          <div class=\"admin-flex admin-gap-1\">\n                                                                            <button\n                                                                              onclick=\"showWalletModal(<%= user.id %>, '<%= (user.name || user.email || '').replace(/'/g, \"\n                                                                              \\\\'\") %>', <%= typeof user.store_credit\n                                                                                !=='undefined' ?\n                                                                                parseFloat(user.store_credit ||\n                                                                                0).toFixed(2) : '0.00' %>)\"\n                                                                                class=\"btn-premium btn-wallet\">\n                                                                                <%= typeof lang !=='undefined' &&\n                                                                                  lang==='en' ? 'Manage Wallet'\n                                                                                  : 'إدارة المحفظة' %>\n                                                                            </button>\n                                                                            <% if (user.is_banned) { %>\n                                                                              <button\n                                                                                onclick=\"unbanUser(<%= user.id %>)\"\n                                                                                class=\"btn-premium btn-activate\">\n                                                                                <%= typeof lang !=='undefined' &&\n                                                                                  lang==='en' ? 'Unban' : 'إلغاء الحظر'\n                                                                                  %>\n                                                                              </button>\n                                                                              <% } else { %>\n                                                                                <button\n                                                                                  onclick=\"banUser(<%= user.id %>)\"\n                                                                                  class=\"btn-premium btn-deactivate\">\n                                                                                  <%= typeof lang !=='undefined' &&\n                                                                                    lang==='en' ? 'Ban' : 'حظر' %>\n                                                                                </button>\n                                                                                <% } %>\n                                                                                  <button\n                                                                                    onclick=\"deleteUser(<%= user.id %>, '<%= (user.name || user.email || '').replace(/'/g, \"\n                                                                                    \\\\'\") %>')\"\n                                                                                    class=\"btn-premium btn-delete\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'Delete' : 'حذف' %>\n                                                                                  </button>\n                                                                                  <button\n                                                                                    onclick=\"resetUserPassword(<%= user.id %>, '<%= (user.email || '').replace(/'/g, \"\n                                                                                    \\\\'\") %>')\"\n                                                                                    class=\"btn-premium btn-secondary\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'Reset Password'\n                                                                                      : 'إعادة تعيين كلمة المرور' %>\n                                                                                  </button>\n                                                                          </div>\n                                                                        </td>\n                                                                      </tr>\n                                                                      <% }); %>\n                                                                  </tbody>\n                                                                </table>\n                                                              </div>\n                                                              <% } else { %>\n                                                                <p>\n                                                                  <%= typeof lang !=='undefined' && lang==='en'\n                                                                    ? 'No users found' : 'لا يوجد مستخدمين' %>\n                                                                </p>\n                                                                <% } %>\n\n                                                                  <% } else if (typeof view !=='undefined' &&\n                                                                    view==='notifications' ) { %>\n                                                                    <!-- Send Notifications -->\n                                                                    <h1 class=\"admin-page-title\">\n                                                                      <%= typeof lang !=='undefined' && lang==='en'\n                                                                        ? 'Send Notifications' : 'إرسال إشعارات' %>\n                                                                    </h1>\n\n                                                                    <% if (typeof success !=='undefined' && success) {\n                                                                      %>\n                                                                      <div class=\"success-message\">\n                                                                        <%= decodeURIComponent(success) %>\n                                                                      </div>\n                                                                      <% } %>\n                                                                        <% if (typeof error !=='undefined' && error) {\n                                                                          %>\n                                                                          <div class=\"error-message\">\n                                                                            <%= decodeURIComponent(error) %>\n                                                                          </div>\n                                                                          <% } %>\n\n                                                                            <div class=\"admin-card\">\n                                                                              <h2>\n                                                                                <%= typeof lang !=='undefined' &&\n                                                                                  lang==='en'\n                                                                                  ? 'Send Notification Email'\n                                                                                  : 'إرسال بريد إشعار' %>\n                                                                              </h2>\n                                                                              <form action=\"/admin/notifications/send\"\n                                                                                method=\"POST\" class=\"admin-form\">\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"target_group\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'Target Group'\n                                                                                      : 'المجموعة المستهدفة' %>\n                                                                                  </label>\n                                                                                  <select id=\"target_group\"\n                                                                                    name=\"target_group\"\n                                                                                    class=\"admin-select\" required>\n                                                                                    <option value=\"all\">\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en' ? 'All Users'\n                                                                                        : 'جميع المستخدمين' %>\n                                                                                    </option>\n                                                                                    <option value=\"marketing\">\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en'\n                                                                                        ? 'Users with Marketing Enabled'\n                                                                                        : 'المستخدمون مع تفعيل التسويق'\n                                                                                        %>\n                                                                                    </option>\n                                                                                    <option value=\"security\">\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en'\n                                                                                        ? 'Users with Security Alerts Enabled'\n                                                                                        : 'المستخدمون مع تفعيل تنبيهات الأمان'\n                                                                                        %>\n                                                                                    </option>\n                                                                                    <option value=\"orders\">\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en'\n                                                                                        ? 'Users with Order Updates Enabled'\n                                                                                        : 'المستخدمون مع تفعيل تحديثات الطلبات'\n                                                                                        %>\n                                                                                    </option>\n                                                                                  </select>\n                                                                                </div>\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"subject\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'Subject'\n                                                                                      : 'الموضوع' %>\n                                                                                  </label>\n                                                                                  <input type=\"text\" id=\"subject\"\n                                                                                    name=\"subject\" class=\"admin-input\"\n                                                                                    required\n                                                                                    placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter email subject...' : 'أدخل موضوع البريد...' %>\">\n                                                                                </div>\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"message\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'Message'\n                                                                                      : 'الرسالة' %>\n                                                                                  </label>\n                                                                                  <textarea id=\"message\" name=\"message\"\n                                                                                    rows=\"8\" class=\"admin-textarea\"\n                                                                                    required\n                                                                                    placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter message body...' : 'أدخل نص الرسالة...' %>\"></textarea>\n                                                                                </div>\n                                                                                <button type=\"submit\"\n                                                                                  class=\"btn-premium\">\n                                                                                  <%= typeof lang !=='undefined' &&\n                                                                                    lang==='en' ? 'Send Notification'\n                                                                                    : 'إرسال الإشعار' %>\n                                                                                </button>\n                                                                              </form>\n                                                                            </div>\n\n                                                                            <% if (typeof notificationLogs\n                                                                              !=='undefined' && notificationLogs.length>\n                                                                              0) { %>\n                                                                              <div class=\"admin-orders-list\"\n                                                                                style=\"margin-top: 2rem;\">\n                                                                                <h2>\n                                                                                  <%= typeof lang !=='undefined' &&\n                                                                                    lang==='en' ? 'Notification History'\n                                                                                    : 'سجل الإشعارات' %>\n                                                                                </h2>\n                                                                                <table class=\"admin-table\">\n                                                                                  <thead>\n                                                                                    <tr>\n                                                                                      <th>\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Date'\n                                                                                          : 'التاريخ' %>\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Target Group'\n                                                                                          : 'المجموعة المستهدفة' %>\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Subject'\n                                                                                          : 'الموضوع' %>\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Recipients'\n                                                                                          : 'المستلمون' %>\n                                                                                      </th>\n                                                                                    </tr>\n                                                                                  </thead>\n                                                                                  <tbody>\n                                                                                    <% notificationLogs.forEach(log=>\n                                                                                      { %>\n                                                                                      <tr>\n                                                                                        <td>\n                                                                                          <%= new\n                                                                                            Date(log.created_at).toLocaleString()\n                                                                                            %>\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          <% if\n                                                                                            (log.target_group==='all' )\n                                                                                            { %>\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en' ? 'All Users'\n                                                                                              : 'جميع المستخدمين' %>\n                                                                                              <% } else if\n                                                                                                (log.target_group==='marketing'\n                                                                                                ) { %>\n                                                                                                <%= typeof lang\n                                                                                                  !=='undefined' &&\n                                                                                                  lang==='en'\n                                                                                                  ? 'Marketing Enabled'\n                                                                                                  : 'تفعيل التسويق' %>\n                                                                                                  <% } else if\n                                                                                                    (log.target_group==='security'\n                                                                                                    ) { %>\n                                                                                                    <%= typeof lang\n                                                                                                      !=='undefined' &&\n                                                                                                      lang==='en'\n                                                                                                      ? 'Security Alerts Enabled'\n                                                                                                      : 'تفعيل تنبيهات الأمان'\n                                                                                                      %>\n                                                                                                      <% } else if\n                                                                                                        (log.target_group==='orders'\n                                                                                                        ) { %>\n                                                                                                        <%= typeof lang\n                                                                                                          !=='undefined'\n                                                                                                          && lang==='en'\n                                                                                                          ? 'Order Updates Enabled'\n                                                                                                          : 'تفعيل تحديثات الطلبات'\n                                                                                                          %>\n                                                                                                          <% } %>\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          <%= log.subject %>\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          <%= log.recipients_count %>\n                                                                                        </td>\n                                                                                      </tr>\n                                                                                      <% }); %>\n                                                                                  </tbody>\n                                                                                </table>\n                                                                              </div>\n                                                                              <% } %>\n\n                                                                                <% } else if (typeof view !=='undefined'\n                                                                                  && view==='faqs' ) { %>\n                                                                                  <!-- FAQ Management -->\n                                                                                  <h1 class=\"admin-page-title\">\n                                                                                    <%= typeof lang !=='undefined' &&\n                                                                                      lang==='en' ? 'FAQ Management'\n                                                                                      : 'إدارة الأسئلة الشائعة' %>\n                                                                                  </h1>\n\n                                                                                  <div class=\"admin-card\">\n                                                                                    <h2>\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en' ? 'Add New FAQ'\n                                                                                        : 'إضافة سؤال جديد' %>\n                                                                                    </h2>\n                                                                                    <form action=\"/admin/faqs/add\"\n                                                                                      method=\"POST\" class=\"admin-form\">\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"question_ar\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'Question (Arabic)'\n                                                                                              : 'السؤال (عربي)' %>\n                                                                                          </label>\n                                                                                          <input type=\"text\"\n                                                                                            id=\"question_ar\"\n                                                                                            name=\"question_ar\"\n                                                                                            class=\"admin-input\"\n                                                                                            required>\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"question_en\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'Question (English)'\n                                                                                              : 'السؤال (إنجليزي)' %>\n                                                                                          </label>\n                                                                                          <input type=\"text\"\n                                                                                            id=\"question_en\"\n                                                                                            name=\"question_en\"\n                                                                                            class=\"admin-input\"\n                                                                                            required>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"answer_ar\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'Answer (Arabic)'\n                                                                                              : 'الجواب (عربي)' %>\n                                                                                          </label>\n                                                                                          <textarea id=\"answer_ar\"\n                                                                                            name=\"answer_ar\" rows=\"4\"\n                                                                                            class=\"admin-textarea\"\n                                                                                            required></textarea>\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"answer_en\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'Answer (English)'\n                                                                                              : 'الجواب (إنجليزي)' %>\n                                                                                          </label>\n                                                                                          <textarea id=\"answer_en\"\n                                                                                            name=\"answer_en\" rows=\"4\"\n                                                                                            class=\"admin-textarea\"\n                                                                                            required></textarea>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"display_order\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'Display Order'\n                                                                                              : 'ترتيب العرض' %>\n                                                                                          </label>\n                                                                                          <input type=\"number\"\n                                                                                            id=\"display_order\"\n                                                                                            name=\"display_order\"\n                                                                                            class=\"admin-input\"\n                                                                                            value=\"0\">\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label class=\"checkbox-label\">\n                                                                                            <input type=\"checkbox\"\n                                                                                              name=\"active\" checked>\n                                                                                            <span>\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en' ? 'Active'\n                                                                                                : 'نشط' %>\n                                                                                            </span>\n                                                                                          </label>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <button type=\"submit\"\n                                                                                        class=\"btn-premium\">\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Add FAQ'\n                                                                                          : 'إضافة' %>\n                                                                                      </button>\n                                                                                    </form>\n                                                                                  </div>\n\n                                                                                  <div class=\"faqs-list\">\n                                                                                    <h2>\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en' ? 'FAQs'\n                                                                                        : 'الأسئلة الشائعة' %>\n                                                                                    </h2>\n                                                                                    <% if (typeof faqs !=='undefined' &&\n                                                                                      faqs.length> 0) { %>\n                                                                                      <% faqs.forEach(faq=> { %>\n                                                                                        <div class=\"admin-card\">\n                                                                                          <form\n                                                                                            action=\"/admin/faqs/<%= faq.id %>/edit\"\n                                                                                            method=\"POST\"\n                                                                                            class=\"admin-form\">\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Question (Arabic)'\n                                                                                                    : 'السؤال (عربي)' %>\n                                                                                                </label>\n                                                                                                <input type=\"text\"\n                                                                                                  name=\"question_ar\"\n                                                                                                  value=\"<%= faq.question_ar %>\"\n                                                                                                  required>\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Question (English)'\n                                                                                                    : 'السؤال (إنجليزي)'\n                                                                                                    %>\n                                                                                                </label>\n                                                                                                <input type=\"text\"\n                                                                                                  name=\"question_en\"\n                                                                                                  value=\"<%= faq.question_en %>\"\n                                                                                                  required>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Answer (Arabic)'\n                                                                                                    : 'الجواب (عربي)' %>\n                                                                                                </label>\n                                                                                                <textarea\n                                                                                                  name=\"answer_ar\"\n                                                                                                  rows=\"3\"\n                                                                                                  required><%= faq.answer_ar %></textarea>\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Answer (English)'\n                                                                                                    : 'الجواب (إنجليزي)'\n                                                                                                    %>\n                                                                                                </label>\n                                                                                                <textarea\n                                                                                                  name=\"answer_en\"\n                                                                                                  rows=\"3\"\n                                                                                                  required><%= faq.answer_en %></textarea>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Display Order'\n                                                                                                    : 'ترتيب العرض' %>\n                                                                                                </label>\n                                                                                                <input type=\"number\"\n                                                                                                  name=\"display_order\"\n                                                                                                  value=\"<%= faq.display_order %>\">\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label\n                                                                                                  class=\"checkbox-label\">\n                                                                                                  <input type=\"checkbox\"\n                                                                                                    name=\"active\"\n                                                                                                    <%= faq.active===1\n                                                                                                    ? 'checked' : '' %>>\n                                                                                                  <span>\n                                                                                                    <%= typeof lang\n                                                                                                      !=='undefined' &&\n                                                                                                      lang==='en'\n                                                                                                      ? 'Active' : 'نشط'\n                                                                                                      %>\n                                                                                                  </span>\n                                                                                                </label>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-actions\">\n                                                                                              <button type=\"submit\"\n                                                                                                class=\"btn-save\">\n                                                                                                <%= typeof lang\n                                                                                                  !=='undefined' &&\n                                                                                                  lang==='en' ? 'Save'\n                                                                                                  : 'حفظ' %>\n                                                                                              </button>\n                                                                                              <button type=\"button\"\n                                                                                                class=\"btn-delete\"\n                                                                                                onclick=\"deleteFAQ(<%= faq.id %>)\">\n                                                                                                <%= typeof lang\n                                                                                                  !=='undefined' &&\n                                                                                                  lang==='en' ? 'Delete'\n                                                                                                  : 'حذف' %>\n                                                                                              </button>\n                                                                                            </div>\n                                                                                          </form>\n                                                                                        </div>\n                                                                                        <% }); %>\n                                                                                          <% } else { %>\n                                                                                            <p>\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en' ? 'No FAQs'\n                                                                                                : 'لا توجد أسئلة شائعة'\n                                                                                                %>\n                                                                                            </p>\n                                                                                            <% } %>\n                                                                                  </div>\n\n                                                                                  <% } else if (typeof view\n                                                                                    !=='undefined' && view==='users' ) {\n                                                                                    %>\n                                                                                    <!-- Users Management -->\n                                                                                    <h1 class=\"admin-page-title\">\n                                                                                      <%= typeof lang !=='undefined' &&\n                                                                                        lang==='en' ? 'Users Management'\n                                                                                        : 'إدارة المستخدمين' %>\n                                                                                    </h1>\n\n                                                                                    <div class=\"admin-filters\">\n                                                                                      <form method=\"GET\" action=\"/admin\"\n                                                                                        class=\"filter-form\">\n                                                                                        <input type=\"hidden\" name=\"view\"\n                                                                                          value=\"users\">\n                                                                                        <input type=\"text\" name=\"q\"\n                                                                                          placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' %>\"\n                                                                                          value=\"<%= typeof search !== 'undefined' ? search : '' %>\"\n                                                                                          class=\"admin-input\">\n                                                                                        <button type=\"submit\"\n                                                                                          class=\"btn-premium\">\n                                                                                          <%= typeof lang !=='undefined'\n                                                                                            && lang==='en' ? 'Search'\n                                                                                            : 'بحث' %>\n                                                                                        </button>\n                                                                                      </form>\n                                                                                    </div>\n\n                                                                                    <div class=\"admin-users-list\">\n                                                                                      <h2>\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en' ? 'Users'\n                                                                                          : 'المستخدمون' %>\n                                                                                      </h2>\n                                                                                      <% if (typeof users !=='undefined'\n                                                                                        && users.length> 0) { %>\n                                                                                        <div\n                                                                                          class=\"table-responsive-wrapper\">\n                                                                                          <table class=\"admin-table\">\n                                                                                            <thead>\n                                                                                              <tr>\n                                                                                                <th class=\"col-id\">\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en' ? 'ID'\n                                                                                                    : 'الرقم' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en' ? 'Name'\n                                                                                                    : 'الاسم' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Email' : 'البريد'\n                                                                                                    %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Phone' : 'الهاتف'\n                                                                                                    %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Verified'\n                                                                                                    : 'متحقق' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Created'\n                                                                                                    : 'تاريخ الإنشاء' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Actions'\n                                                                                                    : 'إجراءات' %>\n                                                                                                </th>\n                                                                                              </tr>\n                                                                                            </thead>\n                                                                                            <tbody>\n                                                                                              <% users.forEach(user=>\n                                                                                                { %>\n                                                                                                <tr>\n                                                                                                  <td>\n                                                                                                    <%= user.id %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= user.name %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= user.email %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= user.phone || '-'\n                                                                                                      %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <span\n                                                                                                      class=\"badge badge-<%= user.is_verified ? 'success' : 'secondary' %>\">\n                                                                                                      <%= user.is_verified\n                                                                                                        ? (typeof lang\n                                                                                                        !=='undefined'\n                                                                                                        && lang==='en'\n                                                                                                        ? 'Yes' : 'نعم'\n                                                                                                        ) : (typeof lang\n                                                                                                        !=='undefined'\n                                                                                                        && lang==='en'\n                                                                                                        ? 'No' : 'لا' )\n                                                                                                        %>\n                                                                                                    </span>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= new\n                                                                                                      Date(user.created_at).toLocaleDateString()\n                                                                                                      %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"admin-flex\">\n                                                                                                      <button\n                                                                                                        onclick=\"resetUserPassword(<%= user.id %>, '<%= user.email %>')\"\n                                                                                                        class=\"btn-premium btn-secondary\">\n                                                                                                        <%= typeof lang\n                                                                                                          !=='undefined'\n                                                                                                          && lang==='en'\n                                                                                                          ? 'Reset Password'\n                                                                                                          : 'إعادة تعيين كلمة المرور'\n                                                                                                          %>\n                                                                                                      </button>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                </tr>\n                                                                                                <% }); %>\n                                                                                            </tbody>\n                                                                                          </table>\n                                                                                        </div>\n                                                                                        <% } else { %>\n                                                                                          <p>\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en'\n                                                                                              ? 'No users found'\n                                                                                              : 'لا يوجد مستخدمون' %>\n                                                                                          </p>\n                                                                                          <% } %>\n                                                                                    </div>\n\n                                                                                    <% } else { %>\n                                                                                      <!-- Orders Management -->\n                                                                                      <h1 class=\"admin-page-title\">\n                                                                                        <%= typeof lang !=='undefined' &&\n                                                                                          lang==='en'\n                                                                                          ? 'Orders Management'\n                                                                                          : 'إدارة الطلبات' %>\n                                                                                      </h1>\n\n                                                                                      <div class=\"admin-filters\">\n                                                                                        <form method=\"GET\"\n                                                                                          action=\"/admin\"\n                                                                                          class=\"admin-flex admin-gap-2\">\n                                                                                          <input type=\"hidden\"\n                                                                                            name=\"view\" value=\"orders\">\n                                                                                          <input type=\"text\" name=\"q\"\n                                                                                            placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' %>\"\n                                                                                            value=\"<%= typeof search !== 'undefined' ? search : '' %>\"\n                                                                                            class=\"admin-input\">\n                                                                                          <select name=\"status\"\n                                                                                            class=\"admin-select\">\n                                                                                            <option value=\"\">\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en'\n                                                                                                ? 'All Statuses'\n                                                                                                : 'جميع الحالات' %>\n                                                                                            </option>\n                                                                                            <option value=\"New\"\n                                                                                              <%= typeof statusFilter\n                                                                                              !=='undefined' &&\n                                                                                              statusFilter==='New'\n                                                                                              ? 'selected' : '' %>>New\n                                                                                            </option>\n                                                                                            <option value=\"2FA Done\"\n                                                                                              <%= typeof statusFilter\n                                                                                              !=='undefined' &&\n                                                                                              statusFilter==='2FA Done'\n                                                                                              ? 'selected' : '' %>>2FA\n                                                                                              Done</option>\n                                                                                            <option\n                                                                                              value=\"Under Processing\"\n                                                                                              <%= typeof statusFilter\n                                                                                              !=='undefined' &&\n                                                                                              statusFilter==='Under Processing'\n                                                                                              ? 'selected' : '' %>>\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en'\n                                                                                                ? 'Under Processing'\n                                                                                                : 'قيد التحضير' %>\n                                                                                            </option>\n                                                                                            <option value=\"Delivered\"\n                                                                                              <%= typeof statusFilter\n                                                                                              !=='undefined' &&\n                                                                                              statusFilter==='Delivered'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Delivered</option>\n                                                                                            <option value=\"Closed\"\n                                                                                              <%= typeof statusFilter\n                                                                                              !=='undefined' &&\n                                                                                              statusFilter==='Closed'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Closed\n                                                                                            </option>\n                                                                                          </select>\n                                                                                          <select name=\"payment_status\"\n                                                                                            class=\"admin-select\">\n                                                                                            <option value=\"\">\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en'\n                                                                                                ? 'All Payment Statuses'\n                                                                                                : 'جميع حالات الدفع' %>\n                                                                                            </option>\n                                                                                            <option value=\"Unpaid\"\n                                                                                              <%= typeof paymentFilter\n                                                                                              !=='undefined' &&\n                                                                                              paymentFilter==='Unpaid'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Unpaid\n                                                                                            </option>\n                                                                                            <option\n                                                                                              value=\"Proof Submitted\"\n                                                                                              <%= typeof paymentFilter\n                                                                                              !=='undefined' &&\n                                                                                              paymentFilter==='Proof Submitted'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Proof\n                                                                                              Submitted</option>\n                                                                                            <option value=\"Paid\"\n                                                                                              <%= typeof paymentFilter\n                                                                                              !=='undefined' &&\n                                                                                              paymentFilter==='Paid'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Paid\n                                                                                            </option>\n                                                                                            <option value=\"Rejected\"\n                                                                                              <%= typeof paymentFilter\n                                                                                              !=='undefined' &&\n                                                                                              paymentFilter==='Rejected'\n                                                                                              ? 'selected' : '' %>\n                                                                                              >Rejected</option>\n                                                                                          </select>\n                                                                                          <button type=\"submit\"\n                                                                                            class=\"btn-premium\">\n                                                                                            <%= typeof lang\n                                                                                              !=='undefined' &&\n                                                                                              lang==='en' ? 'Search'\n                                                                                              : 'بحث' %>\n                                                                                          </button>\n                                                                                        </form>\n                                                                                      </div>\n\n                                                                                      <% if (typeof orders\n                                                                                        !=='undefined' && orders.length>\n                                                                                        0) { %>\n                                                                                        <div\n                                                                                          class=\"table-responsive-wrapper\">\n                                                                                          <table class=\"admin-table\">\n                                                                                            <thead>\n                                                                                              <tr>\n                                                                                                <th>ID</th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Customer'\n                                                                                                    : 'العميل' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Product'\n                                                                                                    : 'المنتج' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Platform'\n                                                                                                    : 'المنصة' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en' ? 'Type'\n                                                                                                    : 'النوع' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Quantity'\n                                                                                                    : 'الكمية' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Total'\n                                                                                                    : 'الإجمالي' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Payment'\n                                                                                                    : 'الدفع' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Status'\n                                                                                                    : 'الحالة' %>\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  <%= typeof lang\n                                                                                                    !=='undefined' &&\n                                                                                                    lang==='en'\n                                                                                                    ? 'Actions'\n                                                                                                    : 'إجراءات' %>\n                                                                                                </th>\n                                                                                              </tr>\n                                                                                            </thead>\n                                                                                            <tbody>\n                                                                                              <% orders.forEach(order=>\n                                                                                                { %>\n                                                                                                <tr>\n                                                                                                  <td>\n                                                                                                    <%= order.order_number\n                                                                                                      || order.id %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div>\n                                                                                                      <%= order.user_name\n                                                                                                        %>\n                                                                                                    </div>\n                                                                                                    <div\n                                                                                                      class=\"email-small\">\n                                                                                                      <%= order.user_email\n                                                                                                        %>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= typeof lang\n                                                                                                      !=='undefined' &&\n                                                                                                      lang==='en' ?\n                                                                                                      (order.name_en ||\n                                                                                                      order.name_ar ||\n                                                                                                      order.product_name)\n                                                                                                      : (order.name_ar\n                                                                                                      || order.name_en\n                                                                                                      ||\n                                                                                                      order.product_name)\n                                                                                                      %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= order.platform\n                                                                                                      || '—' %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= order.type || '—'\n                                                                                                      %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= order.quantity ||\n                                                                                                      1 %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <%= order.total_jd ||\n                                                                                                      order.price_jd %>\n                                                                                                      JD\n                                                                                                      <% if\n                                                                                                        (order.discount_code)\n                                                                                                        { %> <small>(\n                                                                                                          <%= order.discount_code\n                                                                                                            %>\n                                                                                                            )\n                                                                                                        </small>\n                                                                                                        <% } %>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <select\n                                                                                                      class=\"admin-select\"\n                                                                                                      data-order-id=\"<%= order.id %>\"\n                                                                                                      onchange=\"updatePaymentStatus(<%= order.id %>, this.value)\">\n                                                                                                      <option\n                                                                                                        value=\"Unpaid\"\n                                                                                                        <%= order.payment_status==='Unpaid'\n                                                                                                        ? 'selected'\n                                                                                                        : '' %>>Unpaid\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Proof Submitted\"\n                                                                                                        <%= order.payment_status==='Proof Submitted'\n                                                                                                        ? 'selected'\n                                                                                                        : '' %>>Proof\n                                                                                                        Submitted\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Paid\"\n                                                                                                        <%= order.payment_status==='Paid'\n                                                                                                        ? 'selected'\n                                                                                                        : '' %>>Paid\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Rejected\"\n                                                                                                        <%= order.payment_status==='Rejected'\n                                                                                                        ? 'selected'\n                                                                                                        : '' %>\n                                                                                                        >Rejected\n                                                                                                      </option>\n                                                                                                    </select>\n                                                                                                    <%# Check if\n                                                                                                      payment proof\n                                                                                                      exists // This\n                                                                                                      would need to be\n                                                                                                      passed from\n                                                                                                      server, but for\n                                                                                                      now we'll show a\n                                                                                                      %>\n                                                                                                      <a href=\"/admin/orders/<%= order.id %>/proof\"\n                                                                                                        class=\"btn-premium btn-secondary admin-mt-1 admin-inline\">\n                                                                                                        <%= typeof lang\n                                                                                                          !=='undefined'\n                                                                                                          && lang==='en'\n                                                                                                          ? 'View Proof'\n                                                                                                          : 'عرض الإثبات'\n                                                                                                          %>\n                                                                                                      </a>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"status-update-container\">\n                                                                                                      <select\n                                                                                                        class=\"admin-select\"\n                                                                                                        data-order-id=\"<%= order.id %>\"\n                                                                                                        onchange=\"showStatusMessageInput(<%= order.id %>, this.value)\">\n                                                                                                        <option\n                                                                                                          value=\"New\"\n                                                                                                          <%= order.status==='New'\n                                                                                                          ? 'selected'\n                                                                                                          : '' %>>New\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"2FA Done\"\n                                                                                                          <%= order.status==='2FA Done'\n                                                                                                          ? 'selected'\n                                                                                                          : '' %>>2FA\n                                                                                                          Done\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Under Processing\"\n                                                                                                          <%= order.status==='Under Processing'\n                                                                                                          ? 'selected'\n                                                                                                          : '' %>>\n                                                                                                          <%= typeof lang\n                                                                                                            !=='undefined'\n                                                                                                            &&\n                                                                                                            lang==='en'\n                                                                                                            ? 'Under Processing'\n                                                                                                            : 'قيد التحضير'\n                                                                                                            %>\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Delivered\"\n                                                                                                          <%= order.status==='Delivered'\n                                                                                                          ? 'selected'\n                                                                                                          : '' %>\n                                                                                                          >Delivered\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Closed\"\n                                                                                                          <%= order.status==='Closed'\n                                                                                                          ? 'selected'\n                                                                                                          : '' %>\n                                                                                                          >Closed\n                                                                                                        </option>\n                                                                                                      </select>\n                                                                                                      <div\n                                                                                                        id=\"status-message-<%= order.id %>\"\n                                                                                                        class=\"status-message-input admin-hidden admin-mt-2\">\n                                                                                                        <textarea\n                                                                                                          id=\"status-message-text-<%= order.id %>\"\n                                                                                                          placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Message to customer (optional)' : 'رسالة للعميل (اختياري)' %>\"\n                                                                                                          rows=\"2\"\n                                                                                                          class=\"admin-w-full\"></textarea>\n                                                                                                        <div\n                                                                                                          class=\"admin-mt-2 admin-flex admin-gap-2\">\n                                                                                                          <button\n                                                                                                            onclick=\"updateOrderStatus(<%= order.id %>)\"\n                                                                                                            class=\"btn-premium btn-save\"\n                                                                                                            style=\"padding: 6px 12px; font-size: 0.85rem;\">\n                                                                                                            <%= typeof\n                                                                                                              lang\n                                                                                                              !=='undefined'\n                                                                                                              &&\n                                                                                                              lang==='en'\n                                                                                                              ? 'Save'\n                                                                                                              : 'حفظ' %>\n                                                                                                          </button>\n                                                                                                          <button\n                                                                                                            onclick=\"hideStatusMessageInput(<%= order.id %>)\"\n                                                                                                            class=\"btn-premium btn-secondary\"\n                                                                                                            style=\"padding: 6px 12px; font-size: 0.85rem;\">\n                                                                                                            <%= typeof\n                                                                                                              lang\n                                                                                                              !=='undefined'\n                                                                                                              &&\n                                                                                                              lang==='en'\n                                                                                                              ? 'Cancel'\n                                                                                                              : 'إلغاء'\n                                                                                                              %>\n                                                                                                          </button>\n                                                                                                        </div>\n                                                                                                      </div>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"admin-flex admin-gap-2\"\n                                                                                                      style=\"flex-direction: column;\">\n                                                                                                      <span\n                                                                                                        class=\"badge badge-<%= (order.status==='Under Processing' ? 'processing' : (order.status==='New' ? 'new' : (order.status==='Delivered' ? 'delivered' : (order.status==='Rejected' ? 'rejected' : (order.status==='2FA Done' ? '2fa' : 'secondary'))))) %>\">\n                                                                                                        <% if\n                                                                                                          (order.status==='Under Processing'\n                                                                                                          ) { %>\n                                                                                                          <%= typeof lang\n                                                                                                            !=='undefined'\n                                                                                                            &&\n                                                                                                            lang==='en'\n                                                                                                            ? 'Under Processing'\n                                                                                                            : 'قيد التحضير'\n                                                                                                            %>\n                                                                                                            <% } else {\n                                                                                                              %>\n                                                                                                              <%= order.status\n                                                                                                                %>\n                                                                                                                <% } %>\n                                                                                                      </span>\n                                                                                                      <div\n                                                                                                        class=\"admin-btn-group\">\n                                                                                                        <button\n                                                                                                          onclick=\"showAccountDetailsModal(<%= order.id %>, '<%= order.product_name %>', '<%= order.order_number || order.id %>')\"\n                                                                                                          class=\"btn-premium btn-wallet\">\n                                                                                                          <%= typeof lang\n                                                                                                            !=='undefined'\n                                                                                                            &&\n                                                                                                            lang==='en'\n                                                                                                            ? 'Send Details'\n                                                                                                            : 'إرسال التفاصيل'\n                                                                                                            %>\n                                                                                                        </button>\n                                                                                                        <button\n                                                                                                          onclick=\"deliverOrder(<%= order.id %>)\"\n                                                                                                          class=\"btn-premium btn-activate\">\n                                                                                                          <%= typeof lang\n                                                                                                            !=='undefined'\n                                                                                                            &&\n                                                                                                            lang==='en'\n                                                                                                            ? 'Deliver'\n                                                                                                            : 'تسليم' %>\n                                                                                                        </button>\n                                                                                                        <button\n                                                                                                          onclick=\"deleteOrder(<%= order.id %>)\"\n                                                                                                          class=\"btn-premium btn-delete\">\n                                                                                                          <%= typeof lang\n                                                                                                            !=='undefined'\n                                                                                                            &&\n                                                                                                            lang==='en'\n                                                                                                            ? 'Delete'\n                                                                                                            : 'حذف' %>\n                                                                                                        </button>\n                                                                                                      </div>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                </tr>\n                                                                                                <% }); %>\n                                                                                            </tbody>\n                                                                                          </table>\n                                                                                        </div>\n                                                                                        <% } else { %>\n                                                                                          <div class=\"no-orders\">\n                                                                                            <p>\n                                                                                              <%= typeof lang\n                                                                                                !=='undefined' &&\n                                                                                                lang==='en'\n                                                                                                ? 'No orders'\n                                                                                                : 'لا توجد طلبات' %>\n                                                                                            </p>\n                                                                                          </div>\n                                                                                          <% } %>\n                                                                                            <% } %>\n    </div>\n  </div>\n</section>\n\n<!-- Account Details Modal -->\n<div id=\"accountDetailsModal\" class=\"admin-modal\">\n  <div class=\"admin-modal-content\">\n    <div class=\"admin-modal-header\">\n      <h2>\n        <%= typeof lang !=='undefined' && lang==='en' ? 'Send Account Details' : 'إرسال تفاصيل الحساب' %>\n      </h2>\n      <button onclick=\"closeAccountDetailsModal()\" class=\"admin-modal-close\">&times;</button>\n    </div>\n    <form id=\"accountDetailsForm\" onsubmit=\"sendAccountDetails(event)\">\n      <input type=\"hidden\" id=\"modal-order-id\" name=\"orderId\">\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Order Number' : 'رقم الطلب' %>\n        </label>\n        <input type=\"text\" id=\"modal-order-number\" readonly class=\"admin-readonly\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Product' : 'المنتج' %>\n        </label>\n        <input type=\"text\" id=\"modal-product-name\" readonly class=\"admin-readonly\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Account Email' : 'بريد الحساب' %> *\n        </label>\n        <input type=\"email\" id=\"account-email\" name=\"email\" required placeholder=\"example@mail.com\" class=\"admin-input\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Account Password' : 'كلمة مرور الحساب' %> *\n        </label>\n        <input type=\"text\" id=\"account-password\" name=\"password\" required class=\"admin-input\"\n          style=\"font-family: monospace;\">\n      </div>\n      <div class=\"form-group admin-mb-4\">\n        <label>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Additional Notes (Instructions, 2FA codes, etc.)'\n            : 'ملاحظات إضافية (تعليمات، أكواد التحقق بخطوتين، إلخ)' %>\n        </label>\n        <textarea id=\"account-notes\" name=\"notes\" rows=\"4\" class=\"admin-textarea\"\n          placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter any additional instructions, 2FA codes, or notes...' : 'أدخل أي تعليمات إضافية، أكواد التحقق بخطوتين، أو ملاحظات...' %>\"></textarea>\n      </div>\n\n      <!-- Security Notice Block -->\n      <div class=\"admin-security-notice\">\n        <h3>\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Security Notice' : 'تنبيه الأمان' %>\n        </h3>\n        <div class=\"admin-mb-3\">\n          <label class=\"checkbox-label admin-flex admin-items-center admin-gap-2\">\n            <input type=\"checkbox\" id=\"security-notice-enabled\" name=\"security_notice_enabled\" checked>\n            <span>\n              <%= typeof lang !=='undefined' && lang==='en' ? 'Enable Security Notice in Email'\n                : 'تفعيل تنبيه الأمان في البريد' %>\n            </span>\n          </label>\n          <small class=\"admin-text-secondary\">\n            <%= typeof lang !=='undefined' && lang==='en'\n              ? 'If unchecked, the security notice will not appear in the email.'\n              : 'إذا تم إلغاء التحديد، لن يظهر تنبيه الأمان في البريد.' %>\n          </small>\n        </div>\n        <div>\n          <label>\n            <%= typeof lang !=='undefined' && lang==='en' ? 'Custom Security Notice (Optional)'\n              : 'تنبيه أمني مخصص (اختياري)' %>\n          </label>\n          <textarea id=\"security-notice-custom\" name=\"security_notice_custom\" rows=\"3\" class=\"admin-textarea\"\n            placeholder=\"<%= typeof lang !== 'undefined' && lang === 'en' ? 'Leave blank to use default notice, or enter custom text...' : 'اتركه فارغاً لاستخدام التنبيه الافتراضي، أو أدخل نصاً مخصصاً...' %>\"></textarea>\n          <small class=\"admin-text-secondary\">\n            <%= typeof lang !=='undefined' && lang==='en'\n              ? 'If blank, the default security notice will be used. If filled, this custom text will replace the default.'\n              : 'إذا كان فارغاً، سيتم استخدام التنبيه الافتراضي. إذا تم ملؤه، سيحل هذا النص المخصص محل الافتراضي.' %>\n          </small>\n        </div>\n      </div>\n\n      <div class=\"admin-modal-footer\">\n        <button type=\"button\" onclick=\"closeAccountDetailsModal()\" class=\"btn-premium btn-secondary\">\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Cancel' : 'إلغاء' %>\n        </button>\n        <button type=\"submit\" class=\"btn-premium btn-save\">\n          <%= typeof lang !=='undefined' && lang==='en' ? 'Send Email' : 'إرسال البريد' %>\n        </button>\n      </div>\n    </form>\n  </div>\n</div>\n\n<style>\n  .modal {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 10000;\n  }\n\n  .modal-content {\n    position: relative;\n    max-height: 90vh;\n    overflow-y: auto;\n  }\n</style>\n\n<script>\n  function showAccountDetailsModal(orderId, productName, orderNumber) {\n    document.getElementById('modal-order-id').value = orderId;\n    document.getElementById('modal-order-number').value = orderNumber;\n    document.getElementById('modal-product-name').value = productName;\n    document.getElementById('account-email').value = '';\n    document.getElementById('account-password').value = '';\n    document.getElementById('account-notes').value = '';\n    // Reset security notice fields to defaults\n    document.getElementById('security-notice-enabled').checked = true;\n    document.getElementById('security-notice-custom').value = '';\n    document.getElementById('accountDetailsModal').style.display = 'flex';\n  }\n\n  function closeAccountDetailsModal() {\n    document.getElementById('accountDetailsModal').style.display = 'none';\n  }\n\n  function sendAccountDetails(event) {\n    event.preventDefault();\n    const orderId = document.getElementById('modal-order-id').value;\n    const email = document.getElementById('account-email').value;\n    const password = document.getElementById('account-password').value;\n    const notes = document.getElementById('account-notes').value;\n    const securityNoticeEnabled = document.getElementById('security-notice-enabled').checked;\n    const securityNoticeCustom = document.getElementById('security-notice-custom').value.trim();\n\n    if (!email || !password) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Please fill in email and password' : 'يرجى ملء البريد الإلكتروني وكلمة المرور' %>');\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/send-account-details`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({\n        email,\n        password,\n        notes: notes || '',\n        security_notice_enabled: securityNoticeEnabled ? 1 : 0,\n        security_notice_custom: securityNoticeCustom || null\n      })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          const isEn = '<%= typeof lang !== 'undefined' && lang === 'en' ? 'true' : 'false' %>' === 'true';\n          const message = data.emailSent\n            ? (isEn ? 'Account details sent successfully!' : 'تم إرسال تفاصيل الحساب بنجاح!')\n            : (isEn ? 'Account details saved but email failed to send' : 'تم حفظ التفاصيل ولكن فشل إرسال البريد');\n          alert(message);\n          closeAccountDetailsModal();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to send account details' : 'فشل إرسال تفاصيل الحساب' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  // Close modal when clicking outside\n  window.onclick = function (event) {\n    const modal = document.getElementById('accountDetailsModal');\n    if (event.target === modal) {\n      closeAccountDetailsModal();\n    }\n  }\n</script>\n\n<script>\n  function showStatusMessageInput(orderId, newStatus) {\n    const currentStatus = document.querySelector(`select[data-order-id=\"${orderId}\"]`).value;\n    if (currentStatus === newStatus) {\n      return; // Status didn't change\n    }\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    if (messageDiv) {\n      messageDiv.style.display = 'block';\n      // Store the new status in a data attribute\n      messageDiv.setAttribute('data-new-status', newStatus);\n    }\n  }\n\n  function hideStatusMessageInput(orderId) {\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    if (messageDiv) {\n      messageDiv.style.display = 'none';\n      // Reset select to current status\n      const select = document.querySelector(`select[data-order-id=\"${orderId}\"]`);\n      const currentStatus = select.getAttribute('data-current-status') || select.value;\n      select.value = currentStatus;\n    }\n  }\n\n  function updateOrderStatus(orderId) {\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    const newStatus = messageDiv ? messageDiv.getAttribute('data-new-status') : null;\n    const statusMessage = messageDiv ? document.getElementById(`status-message-text-${orderId}`).value.trim() : null;\n\n    if (!newStatus) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Please select a status' : 'يرجى اختيار حالة' %>');\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status: newStatus, status_message: statusMessage || null })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function updatePaymentStatus(orderId, payment_status) {\n    fetch(`/admin/orders/${orderId}/payment-status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ payment_status })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update payment status' : 'فشل تحديث حالة الدفع' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deliverOrder(orderId) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Mark this order as Delivered and send email to customer ? ' : 'هل تريد تسليم هذا الطلب وإرسال بريد إلكتروني للعميل؟' %>')) {\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/deliver`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          const isEn = '<%= typeof lang !== 'undefined' && lang === 'en' ? 'true' : 'false' %>' === 'true';\n          const message = data.emailSent\n            ? (isEn ? 'Order delivered and email sent!' : 'تم التسليم وإرسال البريد!')\n            : (isEn ? 'Order delivered (email failed)' : 'تم التسليم (فشل إرسال البريد)');\n          alert(message);\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to deliver order' : 'فشل تسليم الطلب' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deleteOrder(orderId) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this order ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.' %>')) {\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Order deleted successfully' : 'تم حذف الطلب بنجاح' %>');\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete order' : 'فشل حذف الطلب' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deleteProduct(productId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this product ? ' : 'هل أنت متأكد من حذف هذا المنتج؟' %>')) {\n      fetch(`/admin/products/${productId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete product' : 'فشل حذف المنتج' %>');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        });\n    }\n  }\n\n  function deleteDiscount(discountId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this discount ? ' : 'هل أنت متأكد من حذف هذا الخصم؟' %>')) {\n      fetch(`/admin/discounts/${discountId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete discount' : 'فشل حذف الخصم' %>');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        });\n    }\n  }\n\n  // updateTicketReply function removed - using form submission instead\n\n  function updateTicketStatus(ticketId, status) {\n    fetch(`/admin/tickets/${ticketId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function updateEmailRequestStatus(requestId, form) {\n    const formData = new FormData(form);\n    const status = formData.get('status');\n    const admin_notes = formData.get('admin_notes');\n\n    fetch(`/admin/email-requests/${requestId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status, admin_notes })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Status updated successfully' : 'تم تحديث الحالة بنجاح' %>');\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function toggleAdminStatus(adminId) {\n    fetch(`/admin/admin-users/${adminId}/toggle`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function banUser(userId) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to ban this user ? ' : 'هل أنت متأكد من حظر هذا المستخدم؟' %>')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/ban`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'User banned successfully' : 'تم حظر المستخدم بنجاح' %>');\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to ban user' : 'فشل حظر المستخدم' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function unbanUser(userId) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to unban this user ? ' : 'هل أنت متأكد من إلغاء حظر هذا المستخدم؟' %>')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/unban`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'User unbanned successfully' : 'تم إلغاء حظر المستخدم بنجاح' %>');\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to unban user' : 'فشل إلغاء حظر المستخدم' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deleteUser(userId, userName) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this user ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا المستخدم؟ لا يمكن التراجع عن هذا الإجراء.' %>')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'User deleted successfully' : 'تم حذف المستخدم بنجاح' %>');\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete user' : 'فشل حذف المستخدم' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function resetUserPassword(userId, userEmail) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Reset password for ' : 'إعادة تعيين كلمة المرور لـ ' %>' + userEmail + '?')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/reset-password`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Password reset! New password: ' : 'تم إعادة تعيين كلمة المرور! كلمة المرور الجديدة: ' %>' + data.tempPassword);\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to reset password' : 'فشل إعادة تعيين كلمة المرور' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deleteAdmin(adminId, adminUsername) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this admin ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا المدير؟ لا يمكن التراجع عن هذا الإجراء.' %>')) {\n      return;\n    }\n\n    fetch(`/admin/admins/${adminId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Admin deleted successfully' : 'تم حذف المدير بنجاح' %>');\n          location.reload();\n        } else {\n          alert(data.error || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete admin' : 'فشل حذف المدير' %>');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function deleteFAQ(faqId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Delete this FAQ ? ' : 'حذف هذا السؤال؟' %>')) {\n      fetch(`/admin/faqs/${faqId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete FAQ' : 'فشل حذف السؤال' %>');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        });\n    }\n  }\n\n  function changeAdminUsername(adminId, currentUsername) {\n    const newUsername = prompt('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter new username: ' : 'أدخل اسم المستخدم الجديد: ' %>', currentUsername);\n    if (!newUsername || newUsername.trim() === '') {\n      return;\n    }\n\n    if (newUsername.trim() === currentUsername) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Username is the same' : 'اسم المستخدم هو نفسه' %>');\n      return;\n    }\n\n    fetch(`/admin/admin-users/${adminId}/change-username`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ username: newUsername.trim() })\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Username changed successfully' : 'تم تغيير اسم المستخدم بنجاح' %>');\n          location.reload();\n        } else {\n          alert(data.message || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to change username' : 'فشل تغيير اسم المستخدم' %>');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function changeAdminPassword(adminId) {\n    const isSelf = <%= typeof adminId !== 'undefined' ? adminId : 'null' %> === adminId;\n    const currentPassword = prompt('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter current password: ' : 'أدخل كلمة المرور الحالية: ' %>');\n    if (!currentPassword) {\n      return;\n    }\n\n    const newPassword = prompt('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Enter new password(min 8 characters): ' : 'أدخل كلمة المرور الجديدة(8 أحرف على الأقل): ' %>');\n    if (!newPassword || newPassword.length < 8) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Password must be at least 8 characters' : 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' %>');\n      return;\n    }\n\n    const confirmPassword = prompt('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Confirm new password: ' : 'تأكيد كلمة المرور الجديدة: ' %>');\n    if (newPassword !== confirmPassword) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Passwords do not match' : 'كلمات المرور غير متطابقة' %>');\n      return;\n    }\n\n    fetch(`/admin/admin-users/${adminId}/change-password`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({\n        currentPassword: currentPassword,\n        newPassword: newPassword\n      })\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Password changed successfully' : 'تم تغيير كلمة المرور بنجاح' %>');\n          if (isSelf) {\n            // If changing own password, redirect to login\n            setTimeout(() => {\n              window.location.href = '/admin/logout';\n            }, 1500);\n          } else {\n            location.reload();\n          }\n        } else {\n          alert(data.message || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to change password' : 'فشل تغيير كلمة المرور' %>');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  }\n\n  function resetAdminPassword(adminId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Generate a new temporary password for this admin ? ' : 'إنشاء كلمة مرور مؤقتة جديدة لهذا المدير؟' %>')) {\n      fetch(`/admin/admin-users/${adminId}/reset-password`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            // Show password in a modal with copy button\n            const modal = document.createElement('div');\n            modal.className = 'password-modal';\n            modal.innerHTML = `\n          <div class=\"password-modal-content\">\n            <h3><%= typeof lang !== 'undefined' && lang === 'en' ? 'New Password Generated' : 'تم إنشاء كلمة مرور جديدة' %></h3>\n            <p><%= typeof lang !== 'undefined' && lang === 'en' ? 'Copy this password now. It will not be shown again:' : 'انسخ كلمة المرور الآن. لن تظهر مرة أخرى:' %></p>\n            <div class=\"password-display\">\n              <input type=\"text\" id=\"tempPassword\" value=\"${data.tempPassword}\" readonly>\n              <button onclick=\"copyPassword()\" class=\"btn-copy\"><%= typeof lang !== 'undefined' && lang === 'en' ? 'Copy' : 'نسخ' %></button>\n            </div>\n            <button onclick=\"this.closest('.password-modal').remove()\" class=\"btn-close\"><%= typeof lang !== 'undefined' && lang === 'en' ? 'Close' : 'إغلاق' %></button>\n          </div>\n        `;\n            document.body.appendChild(modal);\n\n            // Auto-copy to clipboard\n            setTimeout(() => {\n              const input = document.getElementById('tempPassword');\n              input.select();\n              document.execCommand('copy');\n            }, 100);\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to reset password' : 'فشل إعادة تعيين كلمة المرور' %>');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        });\n    }\n  }\n\n  function deleteSlide(slideId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this slide ? ' : 'هل أنت متأكد من حذف هذه الشريحة؟' %>')) {\n      const form = document.createElement('form');\n      form.method = 'POST';\n      form.action = `/admin/slideshow/${slideId}/delete`;\n      document.body.appendChild(form);\n      form.submit();\n    }\n  }\n\n  function deletePolicy(policyId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this policy ? ' : 'هل أنت متأكد من حذف هذه السياسة؟' %>')) {\n      fetch(`/admin/policies/${policyId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete policy' : 'فشل حذف السياسة' %>');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        });\n    }\n  }\n\n  function deletePaymentMethod(methodId) {\n    if (confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this payment method ? ' : 'هل أنت متأكد من حذف طريقة الدفع هذه؟' %>')) {\n      const form = document.createElement('form');\n      form.method = 'POST';\n      form.action = `/admin/payment-methods/${methodId}/delete`;\n      document.body.appendChild(form);\n      form.submit();\n    }\n  }\n\n  function copyPassword() {\n    const input = document.getElementById('tempPassword');\n    input.select();\n    document.execCommand('copy');\n    const btn = event.target;\n    const originalText = btn.textContent;\n    btn.textContent = '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Copied!' : 'تم النسخ!' %>';\n    setTimeout(() => {\n      btn.textContent = originalText;\n    }, 2000);\n  }\n\n<% if (typeof view !== 'undefined' && view === 'promo-codes') { %>\n    function togglePromoFields() {\n      const type = document.getElementById('promo_type').value;\n      const walletRow = document.getElementById('wallet-amount-row');\n      const productRow = document.getElementById('product-row');\n      const amountInput = document.getElementById('promo_amount');\n      const productSelect = document.getElementById('promo_product');\n\n      if (type === 'WALLET_CREDIT') {\n        walletRow.style.display = 'flex';\n        productRow.style.display = 'none';\n        amountInput.required = true;\n        productSelect.required = false;\n      } else if (type === 'FREE_PRODUCT') {\n        walletRow.style.display = 'none';\n        productRow.style.display = 'flex';\n        amountInput.required = false;\n        productSelect.required = true;\n      }\n    }\n\n    document.getElementById('promo-create-form')?.addEventListener('submit', function (e) {\n      e.preventDefault();\n\n      const code = document.getElementById('promo_code').value.trim();\n      const type = document.getElementById('promo_type').value;\n      const amountJD = document.getElementById('promo_amount').value;\n      const productId = document.getElementById('promo_product').value;\n      const maxUses = document.getElementById('promo_max_uses').value;\n      const expiresAt = document.getElementById('promo_expires').value;\n      const isActive = document.getElementById('promo_active').checked;\n\n      // Validation\n      if (!code) {\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Code is required' : 'الكود مطلوب' %>');\n        return;\n      }\n\n      if (type === 'WALLET_CREDIT' && (!amountJD || parseFloat(amountJD) <= 0)) {\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Amount is required' : 'المبلغ مطلوب' %>');\n        return;\n      }\n\n      if (type === 'FREE_PRODUCT' && (!productId || !parseInt(productId))) {\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Product is required' : 'المنتج مطلوب' %>');\n        return;\n      }\n\n      const data = {\n        code: code.toUpperCase(),\n        type: type,\n        amountJD: type === 'WALLET_CREDIT' ? parseFloat(amountJD) : null,\n        productId: type === 'FREE_PRODUCT' ? parseInt(productId) : null,\n        maxUses: maxUses ? parseInt(maxUses) : 0,\n        expiresAt: expiresAt || null,\n        isActive: isActive\n      };\n\n      const submitBtn = this.querySelector('button[type=\"submit\"]');\n      const originalText = submitBtn.innerHTML;\n      submitBtn.disabled = true;\n      submitBtn.innerHTML = '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Creating...' : 'جاري الإنشاء...' %>';\n\n    fetch('/admin/promo-codes/create', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(data)\n    })\n      .then(res => res.json())\n      .then(response => {\n        if (response.success) {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Promo code created successfully' : 'تم إنشاء كود الخصم بنجاح' %>');\n          location.reload();\n        } else {\n          submitBtn.disabled = false;\n          submitBtn.innerHTML = originalText;\n          alert(response.message || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to create promo code' : 'فشل إنشاء كود الخصم' %>');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        submitBtn.disabled = false;\n        submitBtn.innerHTML = originalText;\n        alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n      });\n  });\n\n  function togglePromo(promoId, newStatus) {\n    fetch(`/admin/promo-codes/toggle/${promoId}`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' }\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update promo code' : 'فشل تحديث كود الخصم' %>');\n        }\n      });\n  }\n\n  function deletePromo(promoId) {\n    if (!confirm('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this promo code ? ' : 'هل أنت متأكد من حذف كود الخصم هذا؟' %>')) {\n      return;\n    }\n    fetch(`/admin/promo-codes/delete/${promoId}`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' }\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete promo code' : 'فشل حذف كود الخصم' %>');\n        }\n      });\n  }\n<% } %>\n\n    function showWalletModal(userId, userName, currentBalance) {\n      const modal = document.createElement('div');\n      modal.className = 'wallet-modal';\n      modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 10000; display: flex; align-items: center; justify-content: center;';\n      modal.innerHTML = `\n    <div style=\"background: var(--black-deep); border: 1px solid var(--accent); border-radius: 12px; padding: 2rem; max-width: 500px; width: 90%; max-height: 90vh; overflow-y: auto;\">\n      <h2 style=\"margin-top: 0; color: var(--accent);\"><%= typeof lang !== 'undefined' && lang === 'en' ? 'Manage Wallet Balance' : 'إدارة رصيد المحفظة' %></h2>\n      <p style=\"color: var(--text-secondary); margin-bottom: 1.5rem;\">\n        <strong><%= typeof lang !== 'undefined' && lang === 'en' ? 'User:' : 'المستخدم:' %></strong> ${userName}<br>\n        <strong><%= typeof lang !== 'undefined' && lang === 'en' ? 'Current Balance:' : 'الرصيد الحالي:' %></strong> <span style=\"color: #22c55e; font-weight: bold;\">${currentBalance} JD</span>\n      </p>\n      <form id=\"walletForm\" onsubmit=\"handleWalletAction(event, ${userId}); return false;\">\n        <div style=\"margin-bottom: 1rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            <%= typeof lang !== 'undefined' && lang === 'en' ? 'Action' : 'الإجراء' %>\n          </label>\n          <select id=\"walletAction\" name=\"action\" required style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary);\">\n            <option value=\"add\"><%= typeof lang !== 'undefined' && lang === 'en' ? 'Add Balance' : 'إضافة رصيد' %></option>\n            <option value=\"deduct\"><%= typeof lang !== 'undefined' && lang === 'en' ? 'Deduct Balance' : 'خصم رصيد' %></option>\n          </select>\n        </div>\n        <div style=\"margin-bottom: 1rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            <%= typeof lang !== 'undefined' && lang === 'en' ? 'Amount (JD)' : 'المبلغ (JD)' %>\n          </label>\n          <input type=\"number\" id=\"walletAmount\" name=\"amount\" step=\"0.01\" min=\"0.01\" required style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary);\">\n        </div>\n        <div style=\"margin-bottom: 1.5rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            <%= typeof lang !== 'undefined' && lang === 'en' ? 'Note (Optional)' : 'ملاحظة (اختياري)' %>\n          </label>\n          <textarea id=\"walletNote\" name=\"note\" rows=\"3\" style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary); resize: vertical;\"></textarea>\n        </div>\n        <div style=\"display: flex; gap: 1rem;\">\n          <button type=\"submit\" style=\"flex: 1; padding: 0.75rem; background: var(--accent); color: var(--black-deep); border: none; border-radius: 6px; cursor: pointer; font-weight: bold;\">\n            <%= typeof lang !== 'undefined' && lang === 'en' ? 'Submit' : 'إرسال' %>\n          </button>\n          <button type=\"button\" onclick=\"this.closest('.wallet-modal').remove()\" style=\"flex: 1; padding: 0.75rem; background: transparent; color: var(--text-primary); border: 1px solid var(--accent); border-radius: 6px; cursor: pointer;\">\n            <%= typeof lang !== 'undefined' && lang === 'en' ? 'Cancel' : 'إلغاء' %>\n          </button>\n        </div>\n      </form>\n    </div>\n  `;\n      document.body.appendChild(modal);\n\n      // Close on outside click\n      modal.addEventListener('click', (e) => {\n        if (e.target === modal) {\n          modal.remove();\n        }\n      });\n    }\n\n  function handleWalletAction(event, userId) {\n    event.preventDefault();\n    const form = event.target;\n    const action = document.getElementById('walletAction').value;\n    const amount = parseFloat(document.getElementById('walletAmount').value);\n    const note = document.getElementById('walletNote').value;\n\n    if (amount <= 0) {\n      alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Amount must be greater than 0' : 'يجب أن يكون المبلغ أكبر من 0' %>');\n      return;\n    }\n\n    const endpoint = action === 'add'\n      ? `/admin/users/${userId}/wallet/add`\n      : `/admin/users/${userId}/wallet/deduct`;\n\n    fetch(endpoint, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n        'Accept': 'application/json',\n      },\n      credentials: 'same-origin',\n      body: JSON.stringify({\n        amount: amount,\n        note: note || ''\n      })\n    })\n      .then(response => {\n        if (!response.ok) {\n          // Try to parse as JSON, fallback to text\n          return response.text().then(text => {\n            let error;\n            try {\n              error = JSON.parse(text);\n            } catch (e) {\n              error = { error: text || 'Request failed' };\n            }\n            throw new Error(error.error || 'Request failed');\n          });\n        }\n        return response.json();\n      })\n      .then(data => {\n        if (data.success) {\n          if (typeof showToast === 'function') {\n            showToast('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Wallet balance updated successfully' : 'تم تحديث رصيد المحفظة بنجاح' %>', 'success');\n          } else {\n            alert('<%= typeof lang !== 'undefined' && lang === 'en' ? 'Wallet balance updated successfully' : 'تم تحديث رصيد المحفظة بنجاح' %>');\n          }\n          document.querySelector('.wallet-modal').remove();\n          setTimeout(() => location.reload(), 1000);\n        } else {\n          if (typeof showToast === 'function') {\n            showToast(data.error || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update wallet balance' : 'فشل تحديث رصيد المحفظة' %>', 'error');\n          } else {\n            alert(data.error || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update wallet balance' : 'فشل تحديث رصيد المحفظة' %>');\n          }\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        if (typeof showToast === 'function') {\n          showToast(error.message || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>', 'error');\n        } else {\n          alert(error.message || '<%= typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' %>');\n        }\n      });\n  }\n</script>"
  , __filename = "C:/Users/Lenovo/OneDrive/Desktop/gaming-zone-finalfix - Copy/gaming-zone/views/admin-dashboard.ejs";
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<section class=\"admin-section\">\n  <div class=\"admin-container\">\n    <div class=\"admin-sidebar shadow-sm\">\n      <h2 class=\"sidebar-title\">\n        ")
    ; __line = 5
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Admin Panel' : 'لوحة التحكم' ))
    ; __append("\n      </h2>\n      <ul class=\"sidebar-menu\">\n        ")
    ; __line = 8
    ;  const canManageOrders=typeof adminRole !=='undefined' && (adminRole==='superadmin' || adminRole==='manager'
          || adminRole==='orders' ); const canManageProducts=typeof adminRole !=='undefined' &&
          (adminRole==='superadmin' || adminRole==='manager' || adminRole==='products' ); const
          canManageDiscounts=typeof adminRole !=='undefined' && (adminRole==='superadmin' || adminRole==='manager' ||
          adminRole==='discounts' ); const canManageTickets=typeof adminRole !=='undefined' && (adminRole==='superadmin'
          || adminRole==='manager' || adminRole==='support' ); const canManagePages=typeof adminRole !=='undefined' &&
          (adminRole==='superadmin' || adminRole==='manager' ); const canManageAdmins=typeof adminRole !=='undefined' &&
          adminRole==='superadmin' ; 
    ; __line = 15
    ; __append("\n          ")
    ; __line = 16
    ;  if (canManageOrders) { 
    ; __append("\n            <li>\n              <a href=\"/admin?view=orders\"\n                class=\"")
    ; __line = 19
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'orders' ? 'active' : '' ))
    ; __append("\">\n                <i class=\"fas fa-shopping-cart\"></i>\n                ")
    ; __line = 21
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Orders' : 'الطلبات' ))
    ; __append("\n              </a>\n            </li>\n            <li>\n              <a href=\"/admin?view=payment-methods\"\n                class=\"")
    ; __line = 26
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'payment-methods' ? 'active' : '' ))
    ; __append("\">\n                <i class=\"fas fa-credit-card\"></i>\n                ")
    ; __line = 28
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Payment Methods' : 'طرق الدفع' ))
    ; __append("\n              </a>\n            </li>\n            ")
    ; __line = 31
    ;  } 
    ; __append("\n              ")
    ; __line = 32
    ;  if (canManageProducts) { 
    ; __append("\n                <li>\n                  <a href=\"/admin?view=products\"\n                    class=\"")
    ; __line = 35
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'products' ? 'active' : '' ))
    ; __append("\">\n                    <i class=\"fas fa-box\"></i>\n                    ")
    ; __line = 37
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Products' : 'المنتجات' ))
    ; __append("\n                  </a>\n                </li>\n                <li>\n                  <a href=\"/admin?view=slideshow\"\n                    class=\"")
    ; __line = 42
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'slideshow' ? 'active' : '' ))
    ; __append("\">\n                    <i class=\"fas fa-images\"></i>\n                    ")
    ; __line = 44
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Slideshow' : 'السلايدشو' ))
    ; __append("\n                  </a>\n                </li>\n                ")
    ; __line = 47
    ;  } 
    ; __append("\n                  ")
    ; __line = 48
    ;  if (canManageDiscounts) { 
    ; __append("\n                    <li>\n                      <a href=\"/admin?view=discounts\"\n                        class=\"")
    ; __line = 51
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'discounts' ? 'active' : '' ))
    ; __append("\">\n                        <i class=\"fas fa-percentage\"></i>\n                        ")
    ; __line = 53
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Discounts' : 'الخصومات' ))
    ; __append("\n                      </a>\n                    </li>\n                    ")
    ; __line = 56
    ;  } 
    ; __append("\n                      ")
    ; __line = 57
    ;  if (canManageAdmins) { 
    ; __append("\n                        <li>\n                          <a href=\"/admin?view=promo-codes\"\n                            class=\"")
    ; __line = 60
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'promo-codes' ? 'active' : '' ))
    ; __append("\">\n                            <i class=\"fas fa-ticket-alt\"></i>\n                            ")
    ; __line = 62
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Promo Codes' : 'أكواد الخصم' ))
    ; __append("\n                          </a>\n                        </li>\n                        ")
    ; __line = 65
    ;  } 
    ; __append("\n                          ")
    ; __line = 66
    ;  if (canManageTickets) { 
    ; __append("\n                            <li>\n                              <a href=\"/admin?view=tickets\"\n                                class=\"")
    ; __line = 69
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'tickets' ? 'active' : '' ))
    ; __append("\">\n                                <i class=\"fas fa-headset\"></i>\n                                ")
    ; __line = 71
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Tickets' : 'التذاكر' ))
    ; __append("\n                              </a>\n                            </li>\n                            <li>\n                              <a href=\"/admin?view=email-requests\"\n                                class=\"")
    ; __line = 76
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'email-requests' ? 'active' : '' ))
    ; __append("\">\n                                <i class=\"fas fa-envelope-open-text\"></i>\n                                ")
    ; __line = 78
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Email Requests' : 'طلبات البريد' ))
    ; __append("\n                              </a>\n                            </li>\n                            ")
    ; __line = 81
    ;  } 
    ; __append("\n                              ")
    ; __line = 82
    ;  if (canManagePages) { 
    ; __append("\n                                <li>\n                                  <a href=\"/admin?view=pages\"\n                                    class=\"")
    ; __line = 85
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'pages' ? 'active' : '' ))
    ; __append("\">\n                                    <i class=\"fas fa-file-alt\"></i>\n                                    ")
    ; __line = 87
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Pages' : 'الصفحات' ))
    ; __append("\n                                  </a>\n                                </li>\n                                <li>\n                                  <a href=\"/admin?view=policies\"\n                                    class=\"")
    ; __line = 92
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'policies' ? 'active' : '' ))
    ; __append("\">\n                                    <i class=\"fas fa-shield-alt\"></i>\n                                    ")
    ; __line = 94
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Policies' : 'السياسات' ))
    ; __append("\n                                  </a>\n                                </li>\n                                <li>\n                                  <a href=\"/admin?view=faqs\"\n                                    class=\"")
    ; __line = 99
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'faqs' ? 'active' : '' ))
    ; __append("\">\n                                    <i class=\"fas fa-question-circle\"></i>\n                                    ")
    ; __line = 101
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'FAQs' : 'الأسئلة الشائعة' ))
    ; __append("\n                                  </a>\n                                </li>\n                                ")
    ; __line = 104
    ;  } 
    ; __append("\n                                  ")
    ; __line = 105
    ;  if (canManageAdmins) { 
    ; __append("\n                                    <li>\n                                      <a href=\"/admin?view=admin-users\"\n                                        class=\"")
    ; __line = 108
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'admin-users' ? 'active' : '' ))
    ; __append("\">\n                                        <i class=\"fas fa-user-shield\"></i>\n                                        ")
    ; __line = 110
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Admin Users' : 'المدراء' ))
    ; __append("\n                                      </a>\n                                    </li>\n                                    <li>\n                                      <a href=\"/admin?view=users\"\n                                        class=\"")
    ; __line = 115
    ; __append(escapeFn( typeof view !== 'undefined' && view === 'users' ? 'active' : '' ))
    ; __append("\">\n                                        <i class=\"fas fa-users\"></i>\n                                        ")
    ; __line = 117
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Users' : 'المستخدمون' ))
    ; __append("\n                                      </a>\n                                    </li>\n                                    ")
    ; __line = 120
    ;  } 
    ; __append("\n      </ul>\n      <a href=\"/admin/logout\" class=\"btn-logout-sidebar\">\n        <i class=\"fas fa-sign-out-alt\"></i>\n        <span>\n          ")
    ; __line = 125
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Logout' : 'تسجيل خروج' ))
    ; __append("\n        </span>\n      </a>\n    </div>\n\n    <div class=\"admin-content-card\">\n      <!-- Stats Cards (shown on all views) -->\n      ")
    ; __line = 132
    ;  if (typeof stats !=='undefined' ) { 
    ; __append("\n        <div class=\"admin-stats\">\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-shopping-bag\"></i></div>\n            <h3>\n              ")
    ; __line = 137
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Orders Today' : 'الطلبات اليوم' ))
    ; __append("\n            </h3>\n            <p class=\"stat-number\">\n              ")
    ; __line = 140
    ; __append(escapeFn( stats.todayOrders || 0 ))
    ; __append("\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-money-check-alt\"></i></div>\n            <h3>\n              ")
    ; __line = 146
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Pending Proof' : 'انتظار الإثبات' ))
    ; __append("\n            </h3>\n            <p class=\"stat-number\">\n              ")
    ; __line = 149
    ; __append(escapeFn( stats.pendingProof || 0 ))
    ; __append("\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-ticket-alt\"></i></div>\n            <h3>\n              ")
    ; __line = 155
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Open Tickets' : 'تذاكر مفتوحة' ))
    ; __append("\n            </h3>\n            <p class=\"stat-number\">\n              ")
    ; __line = 158
    ; __append(escapeFn( stats.openTickets || 0 ))
    ; __append("\n            </p>\n          </div>\n          <div class=\"stat-card\">\n            <div class=\"stat-icon\"><i class=\"fas fa-cubes\"></i></div>\n            <h3>\n              ")
    ; __line = 164
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active Products' : 'منتجات نشطة' ))
    ; __append("\n            </h3>\n            <p class=\"stat-number\">\n              ")
    ; __line = 167
    ; __append(escapeFn( stats.activeProducts || 0 ))
    ; __append("\n            </p>\n          </div>\n        </div>\n        ")
    ; __line = 171
    ;  } 
    ; __append("\n\n          ")
    ; __line = 173
    ;  if (typeof view !=='undefined' && view==='products' ) { 
    ; __append("\n            <!-- Products Management -->\n            <h1 class=\"admin-page-title\">\n              ")
    ; __line = 176
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Products Management' : 'إدارة المنتجات' ))
    ; __append("\n            </h1>\n\n            <div class=\"add-product-card\">\n              <h2>\n                ")
    ; __line = 181
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add New Product' : 'إضافة منتج جديد' ))
    ; __append("\n              </h2>\n              <form action=\"/admin/products/add\" method=\"POST\" enctype=\"multipart/form-data\" class=\"product-form\">\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"name_ar\">\n                      ")
    ; __line = 187
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (Arabic)' : 'الاسم (عربي)' ))
    ; __append("\n                    </label>\n                    <input type=\"text\" id=\"name_ar\" name=\"name_ar\" required>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"name_en\">\n                      ")
    ; __line = 193
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (English)' : 'الاسم (إنجليزي)' ))
    ; __append("\n                    </label>\n                    <input type=\"text\" id=\"name_en\" name=\"name_en\" required>\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"platform\">\n                      ")
    ; __line = 201
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Platform' : 'المنصة' ))
    ; __append("\n                    </label>\n                    <select id=\"platform\" name=\"platform\" required>\n                      <option value=\"PS4\">PS4</option>\n                      <option value=\"PS5\">PS5</option>\n                      <option value=\"Xbox\">Xbox</option>\n                      <option value=\"PC\">PC</option>\n                      <option value=\"Other\">\n                        ")
    ; __line = 209
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Other' : 'أخرى' ))
    ; __append("\n                      </option>\n                    </select>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"type\">\n                      ")
    ; __line = 215
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append("\n                    </label>\n                    <select id=\"type\" name=\"type\" required>\n                      <option value=\"primary\">تفعيل رئيسي (Primary)</option>\n                      <option value=\"secondary\">تفعيل ثانوي (Secondary)</option>\n                      <option value=\"full-access\">تحكّم كامل (Full Access)</option>\n                      <option value=\"ps-plus\">اشتراك بلايستيشن بلس</option>\n                      <option value=\"subscription\">اشتراكات</option>\n                    </select>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"price_jd\">\n                      ")
    ; __line = 227
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Price (JD)' : 'السعر (JD)' ))
    ; __append("\n                    </label>\n                    <input type=\"number\" id=\"price_jd\" name=\"price_jd\" step=\"0.01\" required>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"old_price_jd\">\n                      ")
    ; __line = 233
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Old Price (JD) - Optional'
                        : 'السعر القديم (JD) - اختياري' ))
    ; __line = 234
    ; __append("\n                    </label>\n                    <input type=\"number\" id=\"old_price_jd\" name=\"old_price_jd\" step=\"0.01\"\n                      placeholder=\"")
    ; __line = 237
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'For sale pricing' : 'للعروض' ))
    ; __append("\">\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"on_sale\" id=\"on_sale\">\n                      <span>\n                        ")
    ; __line = 245
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'On Sale' : 'عرض' ))
    ; __append("\n                      </span>\n                    </label>\n                    <input type=\"number\" id=\"sale_price_jd\" name=\"sale_price_jd\" step=\"0.01\"\n                      placeholder=\"")
    ; __line = 249
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Sale Price (JD)' : 'سعر العرض (JD)' ))
    ; __append("\"\n                      class=\"admin-mt-2\" style=\"display: none;\">\n                    <label class=\"checkbox-label admin-mt-2\">\n                      <input type=\"checkbox\" name=\"price_highlight_green\">\n                      <span>\n                        ")
    ; __line = 254
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Highlight price in green'
                          : 'تمييز السعر بالأخضر' ))
    ; __line = 255
    ; __append("\n                      </span>\n                    </label>\n                  </div>\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"track_stock\" id=\"track_stock_new\">\n                      <span>\n                        ")
    ; __line = 263
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Track Stock' : 'تتبع المخزون' ))
    ; __append("\n                      </span>\n                    </label>\n                    <input type=\"number\" id=\"stock_new\" name=\"stock\" min=\"0\"\n                      placeholder=\"")
    ; __line = 267
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Stock Quantity' : 'الكمية' ))
    ; __append("\"\n                      class=\"admin-mt-2\" style=\"display: none;\">\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"description_ar\">\n                      ")
    ; __line = 274
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Description (Arabic)' : 'الوصف (عربي)' ))
    ; __append("\n                    </label>\n                    <textarea id=\"description_ar\" name=\"description_ar\" rows=\"3\"></textarea>\n                  </div>\n                  <div class=\"form-group\">\n                    <label for=\"description_en\">\n                      ")
    ; __line = 280
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Description (English)' : 'الوصف (إنجليزي)' ))
    ; __append("\n                    </label>\n                    <textarea id=\"description_en\" name=\"description_en\" rows=\"3\"></textarea>\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group\">\n                    <label for=\"image\">\n                      ")
    ; __line = 288
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Product Image' : 'صورة المنتج' ))
    ; __append("\n                    </label>\n                    <input type=\"file\" id=\"image\" name=\"image\" accept=\"image/jpeg,image/jpg,image/png,image/webp\">\n                    <small>\n                      ")
    ; __line = 292
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max 2MB. JPG, PNG, WEBP only'
                        : 'الحد الأقصى 2 ميجابايت. JPG, PNG, WEBP فقط' ))
    ; __line = 293
    ; __append("\n                    </small>\n                  </div>\n                  <div class=\"form-group\">\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"active\" checked>\n                      <span>\n                        ")
    ; __line = 300
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                      </span>\n                    </label>\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"hot_deal\" id=\"hot_deal_new\">\n                      <span>\n                        ")
    ; __line = 306
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Hot Deal' : 'عرض ساخن' ))
    ; __append("\n                      </span>\n                    </label>\n                    <label class=\"checkbox-label\">\n                      <input type=\"checkbox\" name=\"best_seller\" id=\"best_seller_new\">\n                      <span>\n                        ")
    ; __line = 312
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Best Seller' : 'الأكثر مبيعاً' ))
    ; __append("\n                      </span>\n                    </label>\n                    <!-- Legacy support -->\n                    <input type=\"hidden\" name=\"is_hot_deal\" id=\"is_hot_deal_new_hidden\">\n                    <input type=\"hidden\" name=\"is_best_seller\" id=\"is_best_seller_new_hidden\">\n                  </div>\n                </div>\n                <button type=\"submit\" class=\"btn-premium btn-save\">\n                  ")
    ; __line = 321
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add' : 'إضافة' ))
    ; __append("\n                </button>\n              </form>\n            </div>\n\n            <div class=\"products-list\">\n              <h2>\n                ")
    ; __line = 328
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current Products' : 'المنتجات الحالية' ))
    ; __append("\n              </h2>\n              ")
    ; __line = 330
    ;  if (typeof products !=='undefined' && products.length> 0) { 
    ; __append("\n                <div class=\"products-table\">\n                  ")
    ; __line = 332
    ;  products.forEach(product=> { 
    ; __append("\n                    <div class=\"product-row\" data-id=\"")
    ; __line = 333
    ; __append(escapeFn( product.id ))
    ; __append("\">\n                      <form action=\"/admin/products/")
    ; __line = 334
    ; __append(escapeFn( product.id ))
    ; __append("/edit\" method=\"POST\" enctype=\"multipart/form-data\"\n                        class=\"edit-product-form\">\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 339
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (AR)' : 'الاسم (عربي)' ))
    ; __append("\n                            </label>\n                            <input type=\"text\" name=\"name_ar\" value=\"")
    ; __line = 341
    ; __append(escapeFn( product.name_ar || product.name || '' ))
    ; __append("\"\n                              required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 346
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (EN)' : 'الاسم (إنجليزي)' ))
    ; __append("\n                            </label>\n                            <input type=\"text\" name=\"name_en\" value=\"")
    ; __line = 348
    ; __append(escapeFn( product.name_en || product.name || '' ))
    ; __append("\"\n                              required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 353
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Platform' : 'المنصة' ))
    ; __append("\n                            </label>\n                            <select name=\"platform\" required>\n                              <option value=\"PS4\" ")
    ; __line = 356
    ; __append(escapeFn( product.platform==='PS4' ? 'selected' : '' ))
    ; __append(">PS4</option>\n                              <option value=\"PS5\" ")
    ; __line = 357
    ; __append(escapeFn( product.platform==='PS5' ? 'selected' : '' ))
    ; __append(">PS5</option>\n                              <option value=\"Xbox\" ")
    ; __line = 358
    ; __append(escapeFn( product.platform==='Xbox' ? 'selected' : '' ))
    ; __append(">Xbox</option>\n                              <option value=\"PC\" ")
    ; __line = 359
    ; __append(escapeFn( product.platform==='PC' ? 'selected' : '' ))
    ; __append(">PC</option>\n                              <option value=\"Other\" ")
    ; __line = 360
    ; __append(escapeFn( product.platform==='Other' ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( typeof lang
                                  !=='undefined' && lang==='en' ? 'Other' : 'أخرى' ))
    ; __line = 361
    ; __append("\n                              </option>\n                            </select>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 367
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append("\n                            </label>\n                            <select name=\"type\" required>\n                              <option value=\"primary\" ")
    ; __line = 370
    ; __append(escapeFn( product.type==='primary' ? 'selected' : '' ))
    ; __append(">تفعيل رئيسي\n                                (Primary)</option>\n                              <option value=\"secondary\" ")
    ; __line = 372
    ; __append(escapeFn( product.type==='secondary' ? 'selected' : '' ))
    ; __append(">تفعيل ثانوي\n                                (Secondary)</option>\n                              <option value=\"full-access\" ")
    ; __line = 374
    ; __append(escapeFn( product.type==='full-access' ? 'selected' : '' ))
    ; __append(">تحكّم\n                                كامل (Full Access)</option>\n                              <option value=\"ps-plus\" ")
    ; __line = 376
    ; __append(escapeFn( product.type==='ps-plus' ? 'selected' : '' ))
    ; __append(">اشتراك بلايستيشن\n                                بلس</option>\n                              <option value=\"subscription\" ")
    ; __line = 378
    ; __append(escapeFn( product.type==='subscription' ? 'selected' : '' ))
    ; __append("\n                                >اشتراكات</option>\n                            </select>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 384
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Price (JD)' : 'السعر (JD)' ))
    ; __append("\n                            </label>\n                            <input type=\"number\" name=\"price_jd\" value=\"")
    ; __line = 386
    ; __append(escapeFn( product.price_jd ))
    ; __append("\" step=\"0.01\" required>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 390
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Old Price (JD) - Optional'
                                : 'السعر القديم (JD) - اختياري' ))
    ; __line = 391
    ; __append("\n                            </label>\n                            <input type=\"number\" name=\"old_price_jd\" value=\"")
    ; __line = 393
    ; __append(escapeFn( product.old_price_jd || '' ))
    ; __append("\"\n                              step=\"0.01\"\n                              placeholder=\"")
    ; __line = 395
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'For sale pricing' : 'للعروض' ))
    ; __append("\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"on_sale\" id=\"on_sale_")
    ; __line = 399
    ; __append(escapeFn( product.id ))
    ; __append("\"\n                                ")
    ; __line = 400
    ; __append(escapeFn( product.on_sale===1 ? 'checked' : '' ))
    ; __append(">\n                              <span>\n                                ")
    ; __line = 402
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'On Sale' : 'عرض' ))
    ; __append("\n                              </span>\n                            </label>\n                            <input type=\"number\" id=\"sale_price_jd_")
    ; __line = 405
    ; __append(escapeFn( product.id ))
    ; __append("\" name=\"sale_price_jd\"\n                              value=\"")
    ; __line = 406
    ; __append(escapeFn( product.sale_price_jd || '' ))
    ; __append("\" step=\"0.01\"\n                              placeholder=\"")
    ; __line = 407
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Sale Price (JD)' : 'سعر العرض (JD)' ))
    ; __append("\"\n                              class=\"admin-mt-2 ")
    ; __line = 408
    ; __append(escapeFn( product.on_sale === 1 ? '' : 'admin-hidden' ))
    ; __append("\">\n                            <label class=\"checkbox-label admin-mt-2\">\n                              <input type=\"checkbox\" name=\"price_highlight_green\" ")
    ; __line = 410
    ; __append(escapeFn( product.price_highlight_green===1
                                ? 'checked' : '' ))
    ; __line = 411
    ; __append(">\n                              <span>\n                                ")
    ; __line = 413
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Highlight price in green'
                                  : 'تمييز السعر بالأخضر' ))
    ; __line = 414
    ; __append("\n                              </span>\n                            </label>\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"track_stock\" id=\"track_stock_")
    ; __line = 420
    ; __append(escapeFn( product.id ))
    ; __append("\"\n                                ")
    ; __line = 421
    ; __append(escapeFn( product.track_stock===1 ? 'checked' : '' ))
    ; __append(">\n                              <span>\n                                ")
    ; __line = 423
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Track Stock' : 'تتبع المخزون' ))
    ; __append("\n                              </span>\n                            </label>\n                            <input type=\"number\" id=\"stock_")
    ; __line = 426
    ; __append(escapeFn( product.id ))
    ; __append("\" name=\"stock\" min=\"0\"\n                              value=\"")
    ; __line = 427
    ; __append(escapeFn( product.stock !== null && product.stock !== undefined ? product.stock : '' ))
    ; __append("\"\n                              placeholder=\"")
    ; __line = 428
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Stock Quantity' : 'الكمية' ))
    ; __append("\"\n                              class=\"admin-mt-2 ")
    ; __line = 429
    ; __append(escapeFn( product.track_stock === 1 ? '' : 'admin-hidden' ))
    ; __append("\">\n                            ")
    ; __line = 430
    ;  if (product.track_stock===1) { 
    ; __append("\n                              <small class=\"admin-block admin-mt-1\" style=\"color: var(--text-secondary);\">\n                                ")
    ; __line = 432
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current stock:' : 'المخزون الحالي:' ))
    ; __append("\n                                  ")
    ; __line = 433
    ; __append(escapeFn( product.stock !==null && product.stock !==undefined ? product.stock : '0' ))
    ; __append("\n                              </small>\n                              ")
    ; __line = 435
    ;  } 
    ; __append("\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 441
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Description (AR)' : 'الوصف (عربي)' ))
    ; __append("\n                            </label>\n                            <textarea name=\"description_ar\" rows=\"2\">")
    ; __line = 443
    ; __append(escapeFn( product.description_ar || '' ))
    ; __append("</textarea>\n                          </div>\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 447
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Description (EN)' : 'الوصف (إنجليزي)' ))
    ; __append("\n                            </label>\n                            <textarea name=\"description_en\" rows=\"2\">")
    ; __line = 449
    ; __append(escapeFn( product.description_en || '' ))
    ; __append("</textarea>\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label>\n                              ")
    ; __line = 455
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Image' : 'الصورة' ))
    ; __append("\n                            </label>\n                            ")
    ; __line = 457
    ;  if (product.image_url) { 
    ; __append("\n                              <img src=\"")
    ; __line = 458
    ; __append(escapeFn( product.image_url ))
    ; __append("\" alt=\"Product\" class=\"admin-img-preview admin-mb-2\">\n                              ")
    ; __line = 459
    ;  } 
    ; __append("\n                                <input type=\"file\" name=\"image\" accept=\"image/jpeg,image/jpg,image/png,image/webp\">\n                                <small>\n                                  ")
    ; __line = 462
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Leave empty to keep current'
                                    : 'اتركه فارغاً للاحتفاظ بالصورة الحالية' ))
    ; __line = 463
    ; __append("\n                                </small>\n                          </div>\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"active\" ")
    ; __line = 468
    ; __append(escapeFn( product.active===1 ? 'checked' : '' ))
    ; __append(">\n                              <span>\n                                ")
    ; __line = 470
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                              </span>\n                            </label>\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"hot_deal\" id=\"hot_deal_")
    ; __line = 474
    ; __append(escapeFn( product.id ))
    ; __append("\"\n                                ")
    ; __line = 475
    ; __append(escapeFn( (product.hot_deal===1 || product.is_hot_deal===1) ? 'checked' : '' ))
    ; __append(">\n                              <span>\n                                ")
    ; __line = 477
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Hot Deal' : 'عرض ساخن' ))
    ; __append("\n                              </span>\n                            </label>\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" name=\"best_seller\" id=\"best_seller_")
    ; __line = 481
    ; __append(escapeFn( product.id ))
    ; __append("\"\n                                ")
    ; __line = 482
    ; __append(escapeFn( (product.best_seller===1 || product.is_best_seller===1) ? 'checked' : '' ))
    ; __append(">\n                              <span>\n                                ")
    ; __line = 484
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Best Seller' : 'الأكثر مبيعاً' ))
    ; __append("\n                              </span>\n                            </label>\n                            <!-- Legacy support - sync with new checkboxes -->\n                            <input type=\"hidden\" name=\"is_hot_deal\" id=\"is_hot_deal_")
    ; __line = 488
    ; __append(escapeFn( product.id ))
    ; __append("_hidden\">\n                            <input type=\"hidden\" name=\"is_best_seller\" id=\"is_best_seller_")
    ; __line = 489
    ; __append(escapeFn( product.id ))
    ; __append("_hidden\">\n                          </div>\n                          <div class=\"form-actions\">\n                            <button type=\"submit\" class=\"btn-premium btn-save\">\n                              ")
    ; __line = 493
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' ))
    ; __append("\n                            </button>\n                            <button type=\"button\" class=\"btn-premium btn-delete\"\n                              onclick=\"deleteProduct(")
    ; __line = 496
    ; __append(escapeFn( product.id ))
    ; __append(")\">\n                              ")
    ; __line = 497
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' ))
    ; __append("\n                            </button>\n                          </div>\n                        </div>\n                      </form>\n                    </div>\n                    ")
    ; __line = 503
    ;  }); 
    ; __append("\n                </div>\n                ")
    ; __line = 505
    ;  } else { 
    ; __append("\n                  <p>\n                    ")
    ; __line = 507
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No products' : 'لا توجد منتجات' ))
    ; __append("\n                  </p>\n                  ")
    ; __line = 509
    ;  } 
    ; __append("\n            </div>\n\n            ")
    ; __line = 512
    ;  } else if (typeof view !=='undefined' && view==='payment-methods' ) { 
    ; __append("\n              <!-- Payment Methods Management -->\n              <h1 class=\"admin-page-title\">\n                ")
    ; __line = 515
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Payment Methods Management' : 'إدارة طرق الدفع' ))
    ; __append("\n              </h1>\n\n              <div class=\"add-product-card\">\n                <h2>\n                  ")
    ; __line = 520
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add New Payment Method' : 'إضافة طريقة دفع جديدة' ))
    ; __append("\n                </h2>\n                <form action=\"/admin/payment-methods/add\" method=\"POST\" class=\"product-form\">\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_name_ar\">\n                        ")
    ; __line = 526
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (Arabic)' : 'الاسم (عربي)' ))
    ; __append(" *\n                      </label>\n                      <input type=\"text\" id=\"pm_name_ar\" name=\"name_ar\" required>\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_name_en\">\n                        ")
    ; __line = 532
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (English)' : 'الاسم (إنجليزي)' ))
    ; __append(" *\n                      </label>\n                      <input type=\"text\" id=\"pm_name_en\" name=\"name_en\" required>\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_instructions_ar\">\n                        ")
    ; __line = 540
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Instructions (Arabic)' : 'التعليمات (عربي)' ))
    ; __append("\n                      </label>\n                      <textarea id=\"pm_instructions_ar\" name=\"instructions_ar\" rows=\"3\"\n                        placeholder=\"")
    ; __line = 543
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Payment instructions...' : 'تعليمات الدفع...' ))
    ; __append("\"></textarea>\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_instructions_en\">\n                        ")
    ; __line = 547
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Instructions (English)' : 'التعليمات (إنجليزي)'
                          ))
    ; __line = 548
    ; __append("\n                      </label>\n                      <textarea id=\"pm_instructions_en\" name=\"instructions_en\" rows=\"3\"\n                        placeholder=\"")
    ; __line = 551
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Payment instructions...' : 'Payment instructions...' ))
    ; __append("\"></textarea>\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label for=\"pm_fee_amount\">\n                        ")
    ; __line = 557
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Fixed Fee (JD)' : 'رسوم ثابتة (JD)' ))
    ; __append("\n                      </label>\n                      <input type=\"number\" id=\"pm_fee_amount\" name=\"fee_amount\" step=\"0.01\" value=\"0\" min=\"0\">\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_fee_percent\">\n                        ")
    ; __line = 563
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Percentage Fee (%)' : 'رسوم نسبة مئوية (%)' ))
    ; __append("\n                      </label>\n                      <input type=\"number\" id=\"pm_fee_percent\" name=\"fee_percent\" step=\"0.01\" value=\"0\" min=\"0\"\n                        max=\"100\">\n                    </div>\n                    <div class=\"form-group\">\n                      <label for=\"pm_display_order\">\n                        ")
    ; __line = 570
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' ))
    ; __append("\n                      </label>\n                      <input type=\"number\" id=\"pm_display_order\" name=\"display_order\" value=\"0\" min=\"0\">\n                    </div>\n                  </div>\n                  <div class=\"form-row\">\n                    <div class=\"form-group\">\n                      <label class=\"checkbox-label\">\n                        <input type=\"checkbox\" name=\"requires_proof\" checked>\n                        <span>\n                          ")
    ; __line = 580
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Requires Payment Proof' : 'يتطلب إثبات دفع' ))
    ; __append("\n                        </span>\n                      </label>\n                    </div>\n                    <div class=\"form-group\">\n                      <label class=\"checkbox-label\">\n                        <input type=\"checkbox\" name=\"active\" checked>\n                        <span>\n                          ")
    ; __line = 588
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                        </span>\n                      </label>\n                    </div>\n                  </div>\n                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                    ")
    ; __line = 594
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add Payment Method' : 'إضافة طريقة دفع' ))
    ; __append("\n                  </button>\n                </form>\n              </div>\n\n              <div class=\"products-list\">\n                <h2>\n                  ")
    ; __line = 601
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current Payment Methods' : 'طرق الدفع الحالية' ))
    ; __append("\n                </h2>\n                ")
    ; __line = 603
    ;  if (typeof paymentMethods !=='undefined' && paymentMethods && paymentMethods.length> 0) { 
    ; __append("\n                  <div class=\"products-table\">\n                    ")
    ; __line = 605
    ;  paymentMethods.forEach(method=> { 
    ; __append("\n                      <div class=\"product-row\" data-id=\"")
    ; __line = 606
    ; __append(escapeFn( method.id ))
    ; __append("\">\n                        <form action=\"/admin/payment-methods/")
    ; __line = 607
    ; __append(escapeFn( method.id ))
    ; __append("/update\" method=\"POST\"\n                          class=\"edit-product-form\">\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 612
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (AR)' : 'الاسم (عربي)' ))
    ; __append("\n                              </label>\n                              <input type=\"text\" name=\"name_ar\" value=\"")
    ; __line = 614
    ; __append(escapeFn( method.name_ar || '' ))
    ; __append("\" required>\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 618
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Name (EN)' : 'الاسم (إنجليزي)' ))
    ; __append("\n                              </label>\n                              <input type=\"text\" name=\"name_en\" value=\"")
    ; __line = 620
    ; __append(escapeFn( method.name_en || '' ))
    ; __append("\" required>\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 626
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Instructions (AR)' : 'التعليمات (عربي)'
                                  ))
    ; __line = 627
    ; __append("\n                              </label>\n                              <textarea name=\"instructions_ar\" rows=\"2\">")
    ; __line = 629
    ; __append(escapeFn( method.instructions_ar || '' ))
    ; __append("</textarea>\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 633
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Instructions (EN)'
                                  : 'التعليمات (إنجليزي)' ))
    ; __line = 634
    ; __append("\n                              </label>\n                              <textarea name=\"instructions_en\" rows=\"2\">")
    ; __line = 636
    ; __append(escapeFn( method.instructions_en || '' ))
    ; __append("</textarea>\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 642
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Fixed Fee (JD)' : 'رسوم ثابتة (JD)' ))
    ; __append("\n                              </label>\n                              <input type=\"number\" name=\"fee_amount\" value=\"")
    ; __line = 644
    ; __append(escapeFn( method.fee_amount || 0 ))
    ; __append("\" step=\"0.01\"\n                                min=\"0\">\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 649
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Percentage Fee (%)'
                                  : 'رسوم نسبة مئوية (%)' ))
    ; __line = 650
    ; __append("\n                              </label>\n                              <input type=\"number\" name=\"fee_percent\" value=\"")
    ; __line = 652
    ; __append(escapeFn( method.fee_percent || 0 ))
    ; __append("\"\n                                step=\"0.01\" min=\"0\" max=\"100\">\n                            </div>\n                            <div class=\"form-group\">\n                              <label>\n                                ")
    ; __line = 657
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' ))
    ; __append("\n                              </label>\n                              <input type=\"number\" name=\"display_order\" value=\"")
    ; __line = 659
    ; __append(escapeFn( method.display_order || 0 ))
    ; __append("\"\n                                min=\"0\">\n                            </div>\n                          </div>\n                          <div class=\"form-row\">\n                            <div class=\"form-group\">\n                              <label class=\"checkbox-label\">\n                                <input type=\"checkbox\" name=\"requires_proof\" ")
    ; __line = 666
    ; __append(escapeFn( method.requires_proof===1 ? 'checked'
                                  : '' ))
    ; __line = 667
    ; __append(">\n                                <span>\n                                  ")
    ; __line = 669
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Requires Proof' : 'يتطلب إثبات' ))
    ; __append("\n                                </span>\n                              </label>\n                            </div>\n                            <div class=\"form-group\">\n                              <label class=\"checkbox-label\">\n                                <input type=\"checkbox\" name=\"active\" ")
    ; __line = 675
    ; __append(escapeFn( method.active===1 ? 'checked' : '' ))
    ; __append(">\n                                <span>\n                                  ")
    ; __line = 677
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                                </span>\n                              </label>\n                            </div>\n                            <div class=\"form-actions\">\n                              <button type=\"submit\" class=\"btn-premium btn-save\">\n                                ")
    ; __line = 683
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' ))
    ; __append("\n                              </button>\n                              <button type=\"button\" class=\"btn-premium btn-delete\"\n                                onclick=\"deletePaymentMethod(")
    ; __line = 686
    ; __append(escapeFn( method.id ))
    ; __append(")\">\n                                ")
    ; __line = 687
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' ))
    ; __append("\n                              </button>\n                              <form action=\"/admin/payment-methods/")
    ; __line = 689
    ; __append(escapeFn( method.id ))
    ; __append("/toggle\" method=\"POST\"\n                                class=\"admin-inline\">\n                                <button type=\"submit\" class=\"btn-premium btn-toggle\">\n                                  ")
    ; __line = 692
    ; __append(escapeFn( method.active===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Disable'
                                    : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Enable' : 'تفعيل' ) ))
    ; __line = 693
    ; __append("\n                                </button>\n                              </form>\n                            </div>\n                          </div>\n                        </form>\n                      </div>\n                      ")
    ; __line = 700
    ;  }); 
    ; __append("\n                  </div>\n                  ")
    ; __line = 702
    ;  } else { 
    ; __append("\n                    <p>\n                      ")
    ; __line = 704
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No payment methods added yet.'
                        : 'لم تتم إضافة طرق دفع بعد.' ))
    ; __line = 705
    ; __append("\n                    </p>\n                    ")
    ; __line = 707
    ;  } 
    ; __append("\n              </div>\n\n              ")
    ; __line = 710
    ;  } else if (typeof view !=='undefined' && view==='slideshow' ) { 
    ; __append("\n                <!-- Slideshow Management -->\n                <h1 class=\"admin-page-title\">\n                  ")
    ; __line = 713
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Slideshow Management' : 'إدارة السلايدشو' ))
    ; __append("\n                </h1>\n\n                <div class=\"add-product-card\">\n                  <h2>\n                    ")
    ; __line = 718
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add New Slide' : 'إضافة شريحة جديدة' ))
    ; __append("\n                  </h2>\n                  <form action=\"/admin/slideshow/add\" method=\"POST\" enctype=\"multipart/form-data\" class=\"product-form\">\n                    <div class=\"form-row\">\n                      <div class=\"form-group\">\n                        <label for=\"slide_image\">\n                          ")
    ; __line = 724
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Image' : 'الصورة' ))
    ; __append(" *\n                        </label>\n                        <input type=\"file\" id=\"slide_image\" name=\"image\" accept=\"image/*\" required>\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_title_ar\">\n                          ")
    ; __line = 730
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (Arabic)' : 'العنوان (عربي)' ))
    ; __append("\n                        </label>\n                        <input type=\"text\" id=\"slide_title_ar\" name=\"title_ar\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_title_en\">\n                          ")
    ; __line = 736
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (English)' : 'العنوان (إنجليزي)' ))
    ; __append("\n                        </label>\n                        <input type=\"text\" id=\"slide_title_en\" name=\"title_en\">\n                      </div>\n                    </div>\n                    <div class=\"form-row\">\n                      <div class=\"form-group\">\n                        <label for=\"slide_link\">\n                          ")
    ; __line = 744
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Link URL (optional)' : 'رابط (اختياري)' ))
    ; __append("\n                        </label>\n                        <input type=\"url\" id=\"slide_link\" name=\"link_url\" placeholder=\"https://...\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label for=\"slide_order\">\n                          ")
    ; __line = 750
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' ))
    ; __append("\n                        </label>\n                        <input type=\"number\" id=\"slide_order\" name=\"display_order\" value=\"0\" min=\"0\">\n                      </div>\n                      <div class=\"form-group\">\n                        <label class=\"checkbox-label\">\n                          <input type=\"checkbox\" name=\"active\" checked>\n                          <span>\n                            ")
    ; __line = 758
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                          </span>\n                        </label>\n                      </div>\n                    </div>\n                    <button type=\"submit\" class=\"btn-premium btn-save\">\n                      ")
    ; __line = 764
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add Slide' : 'إضافة شريحة' ))
    ; __append("\n                    </button>\n                  </form>\n                </div>\n\n                <div class=\"products-list\">\n                  <h2>\n                    ")
    ; __line = 771
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current Slides' : 'الشرائح الحالية' ))
    ; __append("\n                  </h2>\n                  ")
    ; __line = 773
    ;  if (typeof slideshow !=='undefined' && slideshow && slideshow.length> 0) { 
    ; __append("\n                    <div class=\"products-table\">\n                      ")
    ; __line = 775
    ;  slideshow.forEach(slide=> { 
    ; __append("\n                        <div class=\"product-row\" data-id=\"")
    ; __line = 776
    ; __append(escapeFn( slide.id ))
    ; __append("\">\n                          <form action=\"/admin/slideshow/")
    ; __line = 777
    ; __append(escapeFn( slide.id ))
    ; __append("/update\" method=\"POST\"\n                            enctype=\"multipart/form-data\" class=\"edit-product-form\">\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 782
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current Image' : 'الصورة الحالية' ))
    ; __append("\n                                </label>\n                                <img src=\"")
    ; __line = 784
    ; __append(escapeFn( slide.image_url ))
    ; __append("\" alt=\"Slide\" class=\"admin-slide-preview admin-mt-2\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 788
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Change Image' : 'تغيير الصورة' ))
    ; __append("\n                                </label>\n                                <input type=\"file\" name=\"image\" accept=\"image/*\">\n                              </div>\n                            </div>\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 796
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (AR)' : 'العنوان (عربي)' ))
    ; __append("\n                                </label>\n                                <input type=\"text\" name=\"title_ar\" value=\"")
    ; __line = 798
    ; __append(escapeFn( slide.title_ar || '' ))
    ; __append("\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 802
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (EN)' : 'العنوان (إنجليزي)' ))
    ; __append("\n                                </label>\n                                <input type=\"text\" name=\"title_en\" value=\"")
    ; __line = 804
    ; __append(escapeFn( slide.title_en || '' ))
    ; __append("\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 808
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Link URL' : 'رابط' ))
    ; __append("\n                                </label>\n                                <input type=\"url\" name=\"link_url\" value=\"")
    ; __line = 810
    ; __append(escapeFn( slide.link_url || '' ))
    ; __append("\">\n                              </div>\n                            </div>\n                            <div class=\"form-row\">\n                              <div class=\"form-group\">\n                                <label>\n                                  ")
    ; __line = 816
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Display Order' : 'ترتيب العرض' ))
    ; __append("\n                                </label>\n                                <input type=\"number\" name=\"display_order\" value=\"")
    ; __line = 818
    ; __append(escapeFn( slide.display_order || 0 ))
    ; __append("\"\n                                  min=\"0\">\n                              </div>\n                              <div class=\"form-group\">\n                                <label class=\"checkbox-label\">\n                                  <input type=\"checkbox\" name=\"active\" ")
    ; __line = 823
    ; __append(escapeFn( slide.active===1 ? 'checked' : '' ))
    ; __append(">\n                                  <span>\n                                    ")
    ; __line = 825
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                                  </span>\n                                </label>\n                              </div>\n                              <div class=\"form-actions\">\n                                <button type=\"submit\" class=\"btn-premium btn-save\">\n                                  ")
    ; __line = 831
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' ))
    ; __append("\n                                </button>\n                                <button type=\"button\" class=\"btn-premium btn-delete\"\n                                  onclick=\"deleteSlide(")
    ; __line = 834
    ; __append(escapeFn( slide.id ))
    ; __append(")\">\n                                  ")
    ; __line = 835
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' ))
    ; __append("\n                                </button>\n                                <form action=\"/admin/slideshow/")
    ; __line = 837
    ; __append(escapeFn( slide.id ))
    ; __append("/toggle\" method=\"POST\"\n                                  class=\"admin-inline\">\n                                  <button type=\"submit\" class=\"btn-premium btn-toggle\">\n                                    ")
    ; __line = 840
    ; __append(escapeFn( slide.active===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Disable'
                                      : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Enable' : 'تفعيل' ) ))
    ; __line = 841
    ; __append("\n                                  </button>\n                                </form>\n                              </div>\n                            </div>\n                          </form>\n                        </div>\n                        ")
    ; __line = 848
    ;  }); 
    ; __append("\n                    </div>\n                    ")
    ; __line = 850
    ;  } else { 
    ; __append("\n                      <p>\n                        ")
    ; __line = 852
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No slides added yet.'
                          : 'لم تتم إضافة شرائح بعد.' ))
    ; __line = 853
    ; __append("\n                      </p>\n                      ")
    ; __line = 855
    ;  } 
    ; __append("\n                </div>\n\n                ")
    ; __line = 858
    ;  } else if (typeof view !=='undefined' && view==='discounts' ) { 
    ; __append("\n                  <!-- Discounts Management -->\n                  <h1 class=\"admin-page-title\">\n                    ")
    ; __line = 861
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Discounts Management' : 'إدارة الخصومات' ))
    ; __append("\n                  </h1>\n\n                  <div class=\"add-discount-card\">\n                    <h2>\n                      ")
    ; __line = 866
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add New Discount' : 'إضافة خصم جديد' ))
    ; __append("\n                    </h2>\n                    <form action=\"/admin/discounts/add\" method=\"POST\" class=\"discount-form\">\n                      <div class=\"form-row\">\n                        <div class=\"form-group\">\n                          <label for=\"code\">\n                            ")
    ; __line = 872
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Discount Code' : 'كود الخصم' ))
    ; __append("\n                          </label>\n                          <input type=\"text\" id=\"code\" name=\"code\" required>\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"type\">\n                            ")
    ; __line = 878
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append("\n                          </label>\n                          <select id=\"type\" name=\"type\" required>\n                            <option value=\"percent\">\n                              ")
    ; __line = 882
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Percentage' : 'نسبة مئوية' ))
    ; __append("\n                            </option>\n                            <option value=\"fixed\">\n                              ")
    ; __line = 885
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Fixed Amount' : 'مبلغ ثابت' ))
    ; __append("\n                            </option>\n                          </select>\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"value\">\n                            ")
    ; __line = 891
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' ))
    ; __append("\n                          </label>\n                          <input type=\"number\" id=\"value\" name=\"value\" step=\"0.01\" required>\n                        </div>\n                      </div>\n                      <div class=\"form-row\">\n                        <div class=\"form-group\">\n                          <label for=\"max_uses_total\">\n                            ")
    ; __line = 899
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max Total Uses (0 = unlimited)'
                              : 'الحد الأقصى للاستخدامات (0 = غير محدود)' ))
    ; __line = 900
    ; __append("\n                          </label>\n                          <input type=\"number\" id=\"max_uses_total\" name=\"max_uses_total\" value=\"0\" min=\"0\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"max_uses_per_user\">\n                            ")
    ; __line = 906
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max Uses Per User'
                              : 'الحد الأقصى لكل مستخدم' ))
    ; __line = 907
    ; __append("\n                          </label>\n                          <input type=\"number\" id=\"max_uses_per_user\" name=\"max_uses_per_user\" value=\"1\" min=\"1\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"starts_at\">\n                            ")
    ; __line = 913
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Starts At' : 'يبدأ من' ))
    ; __append("\n                          </label>\n                          <input type=\"datetime-local\" id=\"starts_at\" name=\"starts_at\">\n                        </div>\n                        <div class=\"form-group\">\n                          <label for=\"ends_at\">\n                            ")
    ; __line = 919
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Ends At' : 'ينتهي في' ))
    ; __append("\n                          </label>\n                          <input type=\"datetime-local\" id=\"ends_at\" name=\"ends_at\">\n                        </div>\n                      </div>\n                      <div class=\"form-group\">\n                        <label class=\"checkbox-label\">\n                          <input type=\"checkbox\" name=\"active\" checked>\n                          <span>\n                            ")
    ; __line = 928
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                          </span>\n                        </label>\n                      </div>\n                      <button type=\"submit\" class=\"btn-premium btn-save\">\n                        ")
    ; __line = 933
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add' : 'إضافة' ))
    ; __append("\n                      </button>\n                    </form>\n                  </div>\n\n                  <div class=\"discounts-list\">\n                    <h2>\n                      ")
    ; __line = 940
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Current Discounts' : 'الخصومات الحالية' ))
    ; __append("\n                    </h2>\n                    ")
    ; __line = 942
    ;  if (typeof discounts !=='undefined' && discounts.length> 0) { 
    ; __append("\n                      <div class=\"discounts-table\">\n                        ")
    ; __line = 944
    ;  discounts.forEach(discount=> { 
    ; __append("\n                          <div class=\"discount-row\">\n                            <form action=\"/admin/discounts/")
    ; __line = 946
    ; __append(escapeFn( discount.id ))
    ; __append("/edit\" method=\"POST\"\n                              class=\"edit-discount-form\">\n                              <div class=\"form-row\">\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 951
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' ))
    ; __append("\n                                  </label>\n                                  <input type=\"text\" name=\"code\" value=\"")
    ; __line = 953
    ; __append(escapeFn( discount.code ))
    ; __append("\" required>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 957
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append("\n                                  </label>\n                                  <select name=\"type\" required>\n                                    <option value=\"percent\" ")
    ; __line = 960
    ; __append(escapeFn( discount.type==='percent' ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( typeof
                                        lang !=='undefined' && lang==='en' ? 'Percentage' : 'نسبة مئوية' ))
    ; __line = 961
    ; __append("\n                                    </option>\n                                    <option value=\"fixed\" ")
    ; __line = 963
    ; __append(escapeFn( discount.type==='fixed' ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( typeof lang
                                        !=='undefined' && lang==='en' ? 'Fixed' : 'ثابت' ))
    ; __line = 964
    ; __append("\n                                    </option>\n                                  </select>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 970
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' ))
    ; __append("\n                                  </label>\n                                  <input type=\"number\" name=\"value\" value=\"")
    ; __line = 972
    ; __append(escapeFn( discount.value ))
    ; __append("\" step=\"0.01\" required>\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 976
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Used' : 'مستخدم' ))
    ; __append("\n                                  </label>\n                                  <input type=\"text\"\n                                    value=\"")
    ; __line = 979
    ; __append(escapeFn( discount.used_count ))
    ; __append(" / ")
    ; __append(escapeFn( discount.max_uses_total || '∞' ))
    ; __append("\"\n                                    readonly>\n                                </div>\n                              </div>\n                              <div class=\"form-row\">\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 986
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max Total' : 'الحد الأقصى' ))
    ; __append("\n                                  </label>\n                                  <input type=\"number\" name=\"max_uses_total\"\n                                    value=\"")
    ; __line = 989
    ; __append(escapeFn( discount.max_uses_total || 0 ))
    ; __append("\" min=\"0\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 993
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max Per User' : 'لكل مستخدم' ))
    ; __append("\n                                  </label>\n                                  <input type=\"number\" name=\"max_uses_per_user\"\n                                    value=\"")
    ; __line = 996
    ; __append(escapeFn( discount.max_uses_per_user || 1 ))
    ; __append("\" min=\"1\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 1000
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Starts' : 'يبدأ' ))
    ; __append("\n                                  </label>\n                                  <input type=\"datetime-local\" name=\"starts_at\"\n                                    value=\"")
    ; __line = 1003
    ; __append(escapeFn( discount.starts_at ? new Date(discount.starts_at).toISOString().slice(0, 16) : '' ))
    ; __append("\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label>\n                                    ")
    ; __line = 1007
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Ends' : 'ينتهي' ))
    ; __append("\n                                  </label>\n                                  <input type=\"datetime-local\" name=\"ends_at\"\n                                    value=\"")
    ; __line = 1010
    ; __append(escapeFn( discount.ends_at ? new Date(discount.ends_at).toISOString().slice(0, 16) : '' ))
    ; __append("\">\n                                </div>\n                                <div class=\"form-group\">\n                                  <label class=\"checkbox-label\">\n                                    <input type=\"checkbox\" name=\"active\" ")
    ; __line = 1014
    ; __append(escapeFn( discount.active===1 ? 'checked' : '' ))
    ; __append(">\n                                    <span>\n                                      ")
    ; __line = 1016
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                                    </span>\n                                  </label>\n                                </div>\n                                <div class=\"form-actions\">\n                                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                                    ")
    ; __line = 1022
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save' : 'حفظ' ))
    ; __append("\n                                  </button>\n                                  <button type=\"button\" class=\"btn-premium btn-delete\"\n                                    onclick=\"deleteDiscount(")
    ; __line = 1025
    ; __append(escapeFn( discount.id ))
    ; __append(")\">\n                                    ")
    ; __line = 1026
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' ))
    ; __append("\n                                  </button>\n                                </div>\n                              </div>\n                            </form>\n                          </div>\n                          ")
    ; __line = 1032
    ;  }); 
    ; __append("\n                      </div>\n                      ")
    ; __line = 1034
    ;  } else { 
    ; __append("\n                        <p>\n                          ")
    ; __line = 1036
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No discounts' : 'لا توجد خصومات' ))
    ; __append("\n                        </p>\n                        ")
    ; __line = 1038
    ;  } 
    ; __append("\n                  </div>\n\n                  ")
    ; __line = 1041
    ;  } else if (typeof view !=='undefined' && view==='promo-codes' ) { 
    ; __append("\n                    <!-- Promo Codes Management -->\n                    <h1 class=\"admin-page-title\">\n                      ")
    ; __line = 1044
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Promo Codes Management' : 'إدارة أكواد الخصم' ))
    ; __append("\n                    </h1>\n\n                    <div class=\"add-discount-card\">\n                      <h2>\n                        ")
    ; __line = 1049
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Create New Promo Code' : 'إنشاء كود خصم جديد' ))
    ; __append("\n                      </h2>\n                      <form id=\"promo-create-form\" class=\"discount-form\">\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_code\">\n                              ")
    ; __line = 1055
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' ))
    ; __append(" *\n                            </label>\n                            <input type=\"text\" id=\"promo_code\" name=\"code\" required\n                              placeholder=\"")
    ; __line = 1058
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'e.g., WELCOME2024' : 'مثال: WELCOME2024' ))
    ; __append("\"\n                              class=\"admin-uppercase\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label for=\"promo_type\">\n                              ")
    ; __line = 1063
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append(" *\n                            </label>\n                            <select id=\"promo_type\" name=\"type\" required onchange=\"togglePromoFields()\">\n                              <option value=\"WALLET_CREDIT\">\n                                ")
    ; __line = 1067
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Wallet Credit' : 'رصيد المحفظة' ))
    ; __append("\n                              </option>\n                              <option value=\"FREE_PRODUCT\">\n                                ")
    ; __line = 1070
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Free Product' : 'منتج مجاني' ))
    ; __append("\n                              </option>\n                            </select>\n                          </div>\n                        </div>\n                        <div class=\"form-row\" id=\"wallet-amount-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_amount\">\n                              ")
    ; __line = 1078
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Amount (JD)' : 'المبلغ (JD)' ))
    ; __append(" *\n                            </label>\n                            <input type=\"number\" id=\"promo_amount\" name=\"amountJD\" step=\"0.01\" min=\"0.01\"\n                              placeholder=\"")
    ; __line = 1081
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'e.g., 10.00' : 'مثال: 10.00' ))
    ; __append("\">\n                          </div>\n                        </div>\n                        <div class=\"form-row\" id=\"product-row\" style=\"display: none;\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_product\">\n                              ")
    ; __line = 1087
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Product' : 'المنتج' ))
    ; __append(" *\n                            </label>\n                            <select id=\"promo_product\" name=\"productId\">\n                              <option value=\"\">\n                                ")
    ; __line = 1091
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? '-- Select Product --'
                                  : '-- اختر المنتج --' ))
    ; __line = 1092
    ; __append("\n                              </option>\n                              ")
    ; __line = 1094
    ;  if (typeof products !=='undefined' && products) { 
    ; __append("\n                                ")
    ; __line = 1095
    ;  products.forEach(product=> { 
    ; __append("\n                                  <option value=\"")
    ; __line = 1096
    ; __append(escapeFn( product.id ))
    ; __append("\">\n                                    ")
    ; __line = 1097
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? (product.name_en || product.name_ar)
                                      : (product.name_ar || product.name_en) ))
    ; __line = 1098
    ; __append("\n                                  </option>\n                                  ")
    ; __line = 1100
    ;  }); 
    ; __append("\n                                    ")
    ; __line = 1101
    ;  } 
    ; __append("\n                            </select>\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label for=\"promo_max_uses\">\n                              ")
    ; __line = 1108
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Max Uses (0 = unlimited)'
                                : 'الحد الأقصى للاستخدام (0 = غير محدود)' ))
    ; __line = 1109
    ; __append("\n                            </label>\n                            <input type=\"number\" id=\"promo_max_uses\" name=\"maxUses\" min=\"0\" value=\"0\">\n                          </div>\n                          <div class=\"form-group\">\n                            <label for=\"promo_expires\">\n                              ")
    ; __line = 1115
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Expires At (optional)'
                                : 'ينتهي في (اختياري)' ))
    ; __line = 1116
    ; __append("\n                            </label>\n                            <input type=\"datetime-local\" id=\"promo_expires\" name=\"expiresAt\">\n                          </div>\n                        </div>\n                        <div class=\"form-row\">\n                          <div class=\"form-group\">\n                            <label class=\"checkbox-label\">\n                              <input type=\"checkbox\" id=\"promo_active\" name=\"isActive\" checked>\n                              <span>\n                                ")
    ; __line = 1126
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active' : 'نشط' ))
    ; __append("\n                              </span>\n                            </label>\n                          </div>\n                        </div>\n                        <button type=\"submit\" class=\"btn-premium btn-save\">\n                          ")
    ; __line = 1132
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Create Promo Code' : 'إنشاء كود الخصم' ))
    ; __append("\n                        </button>\n                      </form>\n                    </div>\n\n                    <div class=\"discounts-list\">\n                      <h2>\n                        ")
    ; __line = 1139
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Existing Promo Codes' : 'أكواد الخصم الموجودة'
                          ))
    ; __line = 1140
    ; __append("\n                      </h2>\n                      ")
    ; __line = 1142
    ;  if (typeof promoCodes !=='undefined' && promoCodes && promoCodes.length> 0) { 
    ; __append("\n                        <table class=\"admin-table\">\n                          <thead>\n                            <tr>\n                              <th>\n                                ")
    ; __line = 1147
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Code' : 'الكود' ))
    ; __append("\n                              </th>\n                              <th>\n                                ")
    ; __line = 1150
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Type' : 'النوع' ))
    ; __append("\n                              </th>\n                              <th>\n                                ")
    ; __line = 1153
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Value' : 'القيمة' ))
    ; __append("\n                              </th>\n                              <th>\n                                ")
    ; __line = 1156
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Uses' : 'الاستخدامات' ))
    ; __append("\n                              </th>\n                              <th>\n                                ")
    ; __line = 1159
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Status' : 'الحالة' ))
    ; __append("\n                              </th>\n                              <th>\n                                ")
    ; __line = 1162
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Actions' : 'الإجراءات' ))
    ; __append("\n                              </th>\n                            </tr>\n                          </thead>\n                          <tbody>\n                            ")
    ; __line = 1167
    ;  promoCodes.forEach(promo=> { 
    ; __append("\n                              <tr>\n                                <td><strong>\n                                    ")
    ; __line = 1170
    ; __append(escapeFn( promo.code ))
    ; __append("\n                                  </strong></td>\n                                <td>\n                                  ")
    ; __line = 1173
    ; __append(escapeFn( promo.type==='WALLET_CREDIT' ? (typeof lang !=='undefined' && lang==='en'
                                    ? 'Wallet Credit' : 'رصيد المحفظة' ) : (typeof lang !=='undefined' && lang==='en'
                                    ? 'Free Product' : 'منتج مجاني' ) ))
    ; __line = 1175
    ; __append("\n                                </td>\n                                <td>\n                                  ")
    ; __line = 1178
    ;  if (promo.type==='WALLET_CREDIT' ) { 
    ; __append("\n                                    ")
    ; __line = 1179
    ; __append(escapeFn( promo.amountJD ? promo.amountJD.toFixed(2) + ' JD' : '—' ))
    ; __append("\n                                      ")
    ; __line = 1180
    ;  } else { 
    ; __append("\n                                        ")
    ; __line = 1181
    ; __append(escapeFn( promo.product ? (typeof lang !=='undefined' && lang==='en' ?
                                          (promo.product.name_en || promo.product.name_ar) : (promo.product.name_ar ||
                                          promo.product.name_en)) : '—' ))
    ; __line = 1183
    ; __append("\n                                          ")
    ; __line = 1184
    ;  } 
    ; __append("\n                                </td>\n                                <td>\n                                  ")
    ; __line = 1187
    ; __append(escapeFn( promo.usesCount || 0 ))
    ; __append(" / ")
    ; __append(escapeFn( promo.maxUses> 0 ? promo.maxUses : '∞' ))
    ; __append("\n                                </td>\n                                <td>\n                                  <span class=\"badge badge-")
    ; __line = 1190
    ; __append(escapeFn( promo.isActive === 1 ? 'active' : 'inactive' ))
    ; __append("\">\n                                    ")
    ; __line = 1191
    ; __append(escapeFn( promo.isActive===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Active'
                                      : 'نشط' ) : (typeof lang !=='undefined' && lang==='en' ? 'Inactive' : 'غير نشط' )
                                      ))
    ; __line = 1193
    ; __append("\n                                  </span>\n                                </td>\n                                <td>\n                                  <button onclick=\"togglePromo(")
    ; __line = 1197
    ; __append(escapeFn( promo.id ))
    ; __append(", ")
    ; __append(escapeFn( promo.isActive === 1 ? 0 : 1 ))
    ; __append(")\"\n                                    class=\"btn-premium btn-small\">\n                                    ")
    ; __line = 1199
    ; __append(escapeFn( promo.isActive===1 ? (typeof lang !=='undefined' && lang==='en' ? 'Deactivate'
                                      : 'تعطيل' ) : (typeof lang !=='undefined' && lang==='en' ? 'Activate' : 'تفعيل' )
                                      ))
    ; __line = 1201
    ; __append("\n                                  </button>\n                                  <button onclick=\"deletePromo(")
    ; __line = 1203
    ; __append(escapeFn( promo.id ))
    ; __append(")\"\n                                    class=\"btn-premium btn-small btn-delete\">\n                                    ")
    ; __line = 1205
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete' : 'حذف' ))
    ; __append("\n                                  </button>\n                                </td>\n                              </tr>\n                              ")
    ; __line = 1209
    ;  }); 
    ; __append("\n                          </tbody>\n                        </table>\n                        ")
    ; __line = 1212
    ;  } else { 
    ; __append("\n                          <p>\n                            ")
    ; __line = 1214
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No promo codes found.'
                              : 'لا توجد أكواد خصم.' ))
    ; __line = 1215
    ; __append("\n                          </p>\n                          ")
    ; __line = 1217
    ;  } 
    ; __append("\n                    </div>\n\n                    ")
    ; __line = 1220
    ;  } else if (typeof view !=='undefined' && view==='tickets' ) { 
    ; __append("\n                      <!-- Tickets Management -->\n                      <h1 class=\"admin-page-title\">\n                        ")
    ; __line = 1223
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Support Tickets' : 'إدارة التذاكر' ))
    ; __append("\n                      </h1>\n\n                      ")
    ; __line = 1226
    ;  if (typeof success !=='undefined' && success) { 
    ; __append("\n                        <div class=\"success-message\">\n                          ")
    ; __line = 1228
    ; __append(escapeFn( decodeURIComponent(success) ))
    ; __append("\n                        </div>\n                        ")
    ; __line = 1230
    ;  } 
    ; __append("\n                          ")
    ; __line = 1231
    ;  if (typeof error !=='undefined' && error) { 
    ; __append("\n                            <div class=\"error-message\">\n                              ")
    ; __line = 1233
    ; __append(escapeFn( decodeURIComponent(error) ))
    ; __append("\n                            </div>\n                            ")
    ; __line = 1235
    ;  } 
    ; __append("\n\n                              <div class=\"admin-filters\">\n                                <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                  <input type=\"hidden\" name=\"view\" value=\"tickets\">\n                                  <select name=\"status\" class=\"status-filter\">\n                                    <option value=\"\">\n                                      ")
    ; __line = 1242
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'All Statuses' : 'جميع الحالات' ))
    ; __append("\n                                    </option>\n                                    <option value=\"Open\" ")
    ; __line = 1244
    ; __append(escapeFn( typeof statusFilter !=='undefined' && statusFilter==='Open'
                                      ? 'selected' : '' ))
    ; __line = 1245
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Open'
                                        : 'مفتوح' ))
    ; __line = 1246
    ; __append("\n                                    </option>\n                                    <option value=\"In Progress\" ")
    ; __line = 1248
    ; __append(escapeFn( typeof statusFilter !=='undefined' &&
                                      statusFilter==='In Progress' ? 'selected' : '' ))
    ; __line = 1249
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                        lang==='en' ? 'In Progress' : 'قيد المعالجة' ))
    ; __line = 1250
    ; __append("\n                                    </option>\n                                    <option value=\"Closed\" ")
    ; __line = 1252
    ; __append(escapeFn( typeof statusFilter !=='undefined' &&
                                      statusFilter==='Closed' ? 'selected' : '' ))
    ; __line = 1253
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                        lang==='en' ? 'Closed' : 'مغلق' ))
    ; __line = 1254
    ; __append("\n                                    </option>\n                                  </select>\n                                  <button type=\"submit\" class=\"btn-filter\">\n                                    ")
    ; __line = 1258
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Filter' : 'بحث' ))
    ; __append("\n                                  </button>\n                                </form>\n                              </div>\n\n                              ")
    ; __line = 1263
    ;  if (typeof tickets !=='undefined' && tickets.length> 0) { 
    ; __append("\n                                <div class=\"tickets-admin-list\">\n                                  ")
    ; __line = 1265
    ;  tickets.forEach(ticket=> { 
    ; __append("\n                                    <div class=\"ticket-admin-card\">\n                                      <div class=\"ticket-admin-header\">\n                                        <div>\n                                          <h3>\n                                            ")
    ; __line = 1270
    ; __append(escapeFn( ticket.subject ))
    ; __append("\n                                          </h3>\n                                          <p class=\"ticket-user\">\n                                            ")
    ; __line = 1273
    ; __append(escapeFn( ticket.user_name || 'Anonymous' ))
    ; __append(" (")
    ; __append(escapeFn( typeof ticket.contact_email
                                                !=='undefined' ? ticket.contact_email : ticket.user_email ))
    ; __line = 1274
    ; __append(")\n                                          </p>\n                                        </div>\n                                        <span\n                                          class=\"ticket-status status-")
    ; __line = 1278
    ; __append(escapeFn( ticket.status.toLowerCase().replace(/\s+/g, '-') ))
    ; __append("\">\n                                          ")
    ; __line = 1279
    ; __append(escapeFn( ticket.status ))
    ; __append("\n                                        </span>\n                                      </div>\n                                      <div class=\"ticket-admin-body\">\n                                        <!-- Message Thread -->\n                                        <div class=\"ticket-thread\">\n                                          ")
    ; __line = 1285
    ;  if (typeof ticket.messages !=='undefined' && ticket.messages.length> 0) {
                                            
    ; __line = 1286
    ; __append("\n                                            ")
    ; __line = 1287
    ;  ticket.messages.forEach(msg=> { 
    ; __append("\n                                              <div\n                                                class=\"ticket-message-item ")
    ; __line = 1289
    ; __append(escapeFn( msg.sender_type === 'admin' ? 'admin-message' : 'user-message' ))
    ; __append("\">\n                                                <div class=\"message-header\">\n                                                  <strong>\n                                                    ")
    ; __line = 1292
    ; __append(escapeFn( msg.sender_name || (msg.sender_type==='admin' ? 'Admin' : 'User'
                                                      ) ))
    ; __line = 1293
    ; __append("\n                                                  </strong>\n                                                  <span class=\"message-date\">\n                                                    ")
    ; __line = 1296
    ; __append(escapeFn( new Date(msg.created_at).toLocaleString() ))
    ; __append("\n                                                  </span>\n                                                </div>\n                                                <p class=\"message-content\">\n                                                  ")
    ; __line = 1300
    ; __append(escapeFn( msg.message ))
    ; __append("\n                                                </p>\n                                              </div>\n                                              ")
    ; __line = 1303
    ;  }); 
    ; __append("\n                                                ")
    ; __line = 1304
    ;  } else { 
    ; __append("\n                                                  <p class=\"ticket-message\">\n                                                    ")
    ; __line = 1306
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No messages yet'
                                                      : 'لا توجد رسائل بعد' ))
    ; __line = 1307
    ; __append("\n                                                  </p>\n                                                  ")
    ; __line = 1309
    ;  } 
    ; __append("\n                                        </div>\n\n                                        <!-- Reply Form -->\n                                        <div class=\"ticket-admin-actions\">\n                                          <form class=\"ticket-reply-form\"\n                                            action=\"/admin/tickets/")
    ; __line = 1315
    ; __append(escapeFn( ticket.id ))
    ; __append("/reply\" method=\"POST\"\n                                            onsubmit=\"return true;\">\n                                            <textarea name=\"message\"\n                                              placeholder=\"")
    ; __line = 1318
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Your reply...' : 'ردك...' ))
    ; __append("\"\n                                              rows=\"3\" required></textarea>\n                                            <div class=\"ticket-actions-row\">\n                                              <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                ")
    ; __line = 1322
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Send Reply'
                                                  : 'إرسال الرد' ))
    ; __line = 1323
    ; __append("\n                                              </button>\n                                              <select onchange=\"updateTicketStatus(")
    ; __line = 1325
    ; __append(escapeFn( ticket.id ))
    ; __append(", this.value)\"\n                                                class=\"admin-select status-select\">\n                                                <option value=\"Open\" ")
    ; __line = 1327
    ; __append(escapeFn( ticket.status==='Open' ? 'selected' : '' ))
    ; __append(">\n                                                  ")
    ; __line = 1328
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Open' : 'مفتوح' ))
    ; __append("\n                                                </option>\n                                                <option value=\"In Progress\" ")
    ; __line = 1330
    ; __append(escapeFn( ticket.status==='In Progress'
                                                  ? 'selected' : '' ))
    ; __line = 1331
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                    ? 'In Progress' : 'قيد المعالجة' ))
    ; __line = 1332
    ; __append("\n                                                </option>\n                                                <option value=\"Closed\" ")
    ; __line = 1334
    ; __append(escapeFn( ticket.status==='Closed' ? 'selected' : '' ))
    ; __append(">\n                                                  ")
    ; __line = 1335
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Closed' : 'مغلق' ))
    ; __append("\n                                                </option>\n                                              </select>\n                                            </div>\n                                          </form>\n                                        </div>\n                                        <div class=\"ticket-admin-footer\">\n                                          <p class=\"ticket-date\">\n                                            ")
    ; __line = 1343
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Created:' : 'تاريخ الإنشاء:'
                                              ))
    ; __line = 1344
    ; __append("\n                                              ")
    ; __line = 1345
    ; __append(escapeFn( new Date(ticket.created_at).toLocaleDateString() ))
    ; __append("\n                                          </p>\n                                          <form action=\"/admin/tickets/")
    ; __line = 1347
    ; __append(escapeFn( ticket.id ))
    ; __append("/delete\" method=\"POST\"\n                                            class=\"admin-inline\"\n                                            onsubmit=\"return confirm('")
    ; __line = 1349
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this ticket?' : 'هل أنت متأكد من حذف هذه التذكرة؟' ))
    ; __append("');\">\n                                            <button type=\"submit\" class=\"btn-premium btn-delete\">\n                                              ")
    ; __line = 1351
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete Ticket'
                                                : 'حذف التذكرة' ))
    ; __line = 1352
    ; __append("\n                                            </button>\n                                          </form>\n                                        </div>\n                                      </div>\n                                    </div>\n                                    ")
    ; __line = 1358
    ;  }); 
    ; __append("\n                                </div>\n                                ")
    ; __line = 1360
    ;  } else { 
    ; __append("\n                                  <div class=\"no-tickets\">\n                                    <p>\n                                      ")
    ; __line = 1363
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No tickets' : 'لا توجد تذاكر' ))
    ; __append("\n                                    </p>\n                                  </div>\n                                  ")
    ; __line = 1366
    ;  } 
    ; __append("\n\n                                    ")
    ; __line = 1368
    ;  } else if (typeof view !=='undefined' && view==='email-requests' ) { 
    ; __append("\n                                      <!-- Email Requests Management -->\n                                      <h1 class=\"admin-page-title\">\n                                        ")
    ; __line = 1371
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Email Requests'
                                          : 'طلبات البريد الإلكتروني' ))
    ; __line = 1372
    ; __append("\n                                      </h1>\n\n                                      <div class=\"admin-filters\">\n                                        <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                          <input type=\"hidden\" name=\"view\" value=\"email-requests\">\n                                          <select name=\"status\" class=\"status-filter\">\n                                            <option value=\"\">\n                                              ")
    ; __line = 1380
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'All Statuses'
                                                : 'جميع الحالات' ))
    ; __line = 1381
    ; __append("\n                                            </option>\n                                            <option value=\"Pending\" ")
    ; __line = 1383
    ; __append(escapeFn( typeof statusFilter !=='undefined' &&
                                              statusFilter==='Pending' ? 'selected' : '' ))
    ; __line = 1384
    ; __append(">")
    ; __append(escapeFn( typeof lang
                                                !=='undefined' && lang==='en' ? 'Pending' : 'قيد الانتظار' ))
    ; __line = 1385
    ; __append("\n                                            </option>\n                                            <option value=\"Responded\" ")
    ; __line = 1387
    ; __append(escapeFn( typeof statusFilter !=='undefined' &&
                                              statusFilter==='Responded' ? 'selected' : '' ))
    ; __line = 1388
    ; __append(">")
    ; __append(escapeFn( typeof lang
                                                !=='undefined' && lang==='en' ? 'Responded' : 'تم الرد' ))
    ; __line = 1389
    ; __append("\n                                            </option>\n                                            <option value=\"Closed\" ")
    ; __line = 1391
    ; __append(escapeFn( typeof statusFilter !=='undefined' &&
                                              statusFilter==='Closed' ? 'selected' : '' ))
    ; __line = 1392
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined'
                                                && lang==='en' ? 'Closed' : 'مغلق' ))
    ; __line = 1393
    ; __append("\n                                            </option>\n                                          </select>\n                                          <button type=\"submit\" class=\"btn-filter\">\n                                            ")
    ; __line = 1397
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Filter' : 'بحث' ))
    ; __append("\n                                          </button>\n                                        </form>\n                                      </div>\n\n                                      ")
    ; __line = 1402
    ;  if (typeof emailRequests !=='undefined' && emailRequests.length> 0) { 
    ; __append("\n                                        <div class=\"email-requests-list\">\n                                          ")
    ; __line = 1404
    ;  emailRequests.forEach(request=> { 
    ; __append("\n                                            <div class=\"email-request-admin-card\">\n                                              <div class=\"email-request-admin-header\">\n                                                <div>\n                                                  <h3>\n                                                    ")
    ; __line = 1409
    ; __append(escapeFn( request.subject ))
    ; __append("\n                                                  </h3>\n                                                  <p class=\"email-request-user\">\n                                                    ")
    ; __line = 1412
    ; __append(escapeFn( request.email ))
    ; __append("\n                                                  </p>\n                                                  <p class=\"email-request-date\">\n                                                    ")
    ; __line = 1415
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Date:' : 'التاريخ:'
                                                      ))
    ; __line = 1416
    ; __append("\n                                                      ")
    ; __line = 1417
    ; __append(escapeFn( new Date(request.created_at).toLocaleString() ))
    ; __append("\n                                                  </p>\n                                                </div>\n                                                <span class=\"badge badge-")
    ; __line = 1420
    ; __append(escapeFn( request.status.toLowerCase() ))
    ; __append("\">\n                                                  ")
    ; __line = 1421
    ; __append(escapeFn( request.status ))
    ; __append("\n                                                </span>\n                                              </div>\n                                              <div class=\"email-request-admin-body\">\n                                                <div class=\"email-request-inquiry\">\n                                                  <h4>\n                                                    ")
    ; __line = 1427
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Inquiry:'
                                                      : 'الاستفسار:' ))
    ; __line = 1428
    ; __append("\n                                                  </h4>\n                                                  <p>\n                                                    ")
    ; __line = 1431
    ; __append(escapeFn( request.inquiry ))
    ; __append("\n                                                  </p>\n                                                </div>\n\n                                                ")
    ; __line = 1435
    ;  if (request.admin_notes) { 
    ; __append("\n                                                  <div class=\"email-request-notes\">\n                                                    <h4>\n                                                      ")
    ; __line = 1438
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Admin Notes:'
                                                        : 'ملاحظات الأدمن:' ))
    ; __line = 1439
    ; __append("\n                                                    </h4>\n                                                    <p>\n                                                      ")
    ; __line = 1442
    ; __append(escapeFn( request.admin_notes ))
    ; __append("\n                                                    </p>\n                                                  </div>\n                                                  ")
    ; __line = 1445
    ;  } 
    ; __append("\n\n                                                    <div class=\"email-request-actions\">\n                                                      <form class=\"email-request-form admin-mt-3\"\n                                                        onsubmit=\"event.preventDefault(); updateEmailRequestStatus(")
    ; __line = 1449
    ; __append(escapeFn( request.id ))
    ; __append(", this);\">\n                                                        <div class=\"form-group\">\n                                                          <label for=\"admin_notes_")
    ; __line = 1451
    ; __append(escapeFn( request.id ))
    ; __append("\">\n                                                            ")
    ; __line = 1452
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                              ? 'Admin Notes (optional)' : 'ملاحظات الأدمن (اختياري)' ))
    ; __line = 1453
    ; __append("\n                                                          </label>\n                                                          <textarea id=\"admin_notes_")
    ; __line = 1455
    ; __append(escapeFn( request.id ))
    ; __append("\"\n                                                            name=\"admin_notes\" rows=\"3\"\n                                                            placeholder=\"")
    ; __line = 1457
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Add notes about this request...' : 'أضف ملاحظات حول هذا الطلب...' ))
    ; __append("\">")
    ; __append(escapeFn( request.admin_notes || '' ))
    ; __append("</textarea>\n                                                        </div>\n                                                        <div class=\"form-group\">\n                                                          <label for=\"status_")
    ; __line = 1460
    ; __append(escapeFn( request.id ))
    ; __append("\">\n                                                            ")
    ; __line = 1461
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Status'
                                                              : 'الحالة' ))
    ; __line = 1462
    ; __append("\n                                                          </label>\n                                                          <select id=\"status_")
    ; __line = 1464
    ; __append(escapeFn( request.id ))
    ; __append("\" name=\"status\" required>\n                                                            <option value=\"Pending\" ")
    ; __line = 1465
    ; __append(escapeFn( request.status==='Pending'
                                                              ? 'selected' : '' ))
    ; __line = 1466
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                lang==='en' ? 'Pending' : 'قيد الانتظار' ))
    ; __line = 1467
    ; __append("\n                                                            </option>\n                                                            <option value=\"Responded\" ")
    ; __line = 1469
    ; __append(escapeFn( request.status==='Responded'
                                                              ? 'selected' : '' ))
    ; __line = 1470
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                lang==='en' ? 'Responded' : 'تم الرد' ))
    ; __line = 1471
    ; __append("\n                                                            </option>\n                                                            <option value=\"Closed\" ")
    ; __line = 1473
    ; __append(escapeFn( request.status==='Closed'
                                                              ? 'selected' : '' ))
    ; __line = 1474
    ; __append(">")
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                lang==='en' ? 'Closed' : 'مغلق' ))
    ; __line = 1475
    ; __append("\n                                                            </option>\n                                                          </select>\n                                                        </div>\n                                                        <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                          ")
    ; __line = 1480
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Update Status'
                                                            : 'تحديث الحالة' ))
    ; __line = 1481
    ; __append("\n                                                        </button>\n                                                        <a href=\"mailto:")
    ; __line = 1483
    ; __append(escapeFn( request.email ))
    ; __append("?subject=Re: ")
    ; __append(escapeFn( encodeURIComponent(request.subject) ))
    ; __append("\"\n                                                          class=\"btn-premium btn-save\" target=\"_blank\">\n                                                          ")
    ; __line = 1485
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                            ? 'Reply via Email' : 'الرد عبر البريد' ))
    ; __line = 1486
    ; __append("\n                                                        </a>\n                                                      </form>\n                                                    </div>\n                                              </div>\n                                            </div>\n                                            ")
    ; __line = 1492
    ;  }); 
    ; __append("\n                                        </div>\n                                        ")
    ; __line = 1494
    ;  } else { 
    ; __append("\n                                          <div class=\"no-email-requests\">\n                                            <p>\n                                              ")
    ; __line = 1497
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No email requests'
                                                : 'لا توجد طلبات بريد إلكتروني' ))
    ; __line = 1498
    ; __append("\n                                            </p>\n                                          </div>\n                                          ")
    ; __line = 1501
    ;  } 
    ; __append("\n\n                                            ")
    ; __line = 1503
    ;  } else if (typeof view !=='undefined' && view==='policies' ) { 
    ; __append("\n                                              <!-- Policies Management -->\n                                              <h1 class=\"admin-page-title\">\n                                                ")
    ; __line = 1506
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Policies Management'
                                                  : 'إدارة السياسات' ))
    ; __line = 1507
    ; __append("\n                                              </h1>\n\n                                              <div class=\"add-product-card admin-mb-5\">\n                                                <h2>\n                                                  ")
    ; __line = 1512
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add New Policy'
                                                    : 'إضافة سياسة جديدة' ))
    ; __line = 1513
    ; __append("\n                                                </h2>\n                                                <form action=\"/admin/policies/add\" method=\"POST\" class=\"product-form\">\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_key\">\n                                                        ")
    ; __line = 1519
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Key (unique identifier)' : 'المفتاح (معرف فريد)' ))
    ; __line = 1520
    ; __append("\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_key\" name=\"key\"\n                                                        pattern=\"[a-z0-9_-]+\"\n                                                        placeholder=\"e.g., refund, delivery, warranty\">\n                                                      <small>\n                                                        ")
    ; __line = 1526
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Optional: Unique key for this policy (lowercase, numbers, hyphens, underscores)'
                                                          : 'اختياري: مفتاح فريد لهذه السياسة (أحرف صغيرة، أرقام، شرطات، شرطات سفلية)'
                                                          ))
    ; __line = 1529
    ; __append("\n                                                      </small>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_slug\">\n                                                        ")
    ; __line = 1534
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Slug (URL identifier)' : 'المعرف (معرف الرابط)' ))
    ; __line = 1535
    ; __append("\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_slug\" name=\"slug\"\n                                                        pattern=\"[a-z0-9-]+\" placeholder=\"e.g., shipping-policy\">\n                                                      <small>\n                                                        ")
    ; __line = 1540
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Optional: Used in URL: /policy/[slug]'
                                                          : 'اختياري: يُستخدم في الرابط: /policy/[slug]' ))
    ; __line = 1542
    ; __append("\n                                                      </small>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label class=\"checkbox-label\">\n                                                        <input type=\"checkbox\" name=\"active\" checked>\n                                                        <span>\n                                                          ")
    ; __line = 1549
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active'
                                                            : 'نشط' ))
    ; __line = 1550
    ; __append("\n                                                        </span>\n                                                      </label>\n                                                    </div>\n                                                  </div>\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_title_ar\">\n                                                        ")
    ; __line = 1558
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (Arabic)'
                                                          : 'العنوان (عربي)' ))
    ; __line = 1559
    ; __append(" *\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_title_ar\" name=\"title_ar\" required>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_title_en\">\n                                                        ")
    ; __line = 1565
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Title (English)'
                                                          : 'العنوان (إنجليزي)' ))
    ; __line = 1566
    ; __append(" *\n                                                      </label>\n                                                      <input type=\"text\" id=\"policy_title_en\" name=\"title_en\" required>\n                                                    </div>\n                                                  </div>\n                                                  <div class=\"form-row\">\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_content_ar\">\n                                                        ")
    ; __line = 1574
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Content (Arabic)' : 'المحتوى (عربي)' ))
    ; __line = 1575
    ; __append("\n                                                      </label>\n                                                      <textarea id=\"policy_content_ar\" name=\"content_ar\"\n                                                        rows=\"8\"></textarea>\n                                                    </div>\n                                                    <div class=\"form-group\">\n                                                      <label for=\"policy_content_en\">\n                                                        ")
    ; __line = 1582
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Content (English)' : 'المحتوى (إنجليزي)' ))
    ; __line = 1583
    ; __append("\n                                                      </label>\n                                                      <textarea id=\"policy_content_en\" name=\"content_en\"\n                                                        rows=\"8\"></textarea>\n                                                    </div>\n                                                  </div>\n                                                  <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                    ")
    ; __line = 1590
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add Policy'
                                                      : 'إضافة السياسة' ))
    ; __line = 1591
    ; __append("\n                                                  </button>\n                                                </form>\n                                              </div>\n\n                                              ")
    ; __line = 1596
    ;  if (typeof policies !=='undefined' && policies && policies.length> 0) {
                                                
    ; __line = 1597
    ; __append("\n                                                <div class=\"policies-list\">\n                                                  ")
    ; __line = 1599
    ;  policies.forEach(policy=> { 
    ; __append("\n                                                    <div class=\"policy-admin-item admin-mb-4\">\n                                                      <form action=\"/admin/policies/")
    ; __line = 1601
    ; __append(escapeFn( policy.id ))
    ; __append("/update\"\n                                                        method=\"POST\" class=\"policy-edit-form\">\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              ")
    ; __line = 1606
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Slug'
                                                                : 'المعرف' ))
    ; __line = 1607
    ; __append("\n                                                            </label>\n                                                            <input type=\"text\" value=\"")
    ; __line = 1609
    ; __append(escapeFn( policy.slug ))
    ; __append("\" readonly\n                                                              class=\"admin-readonly\">\n                                                            <small>\n                                                              ")
    ; __line = 1612
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'URL identifier (cannot be changed)'
                                                                : 'معرف الرابط (لا يمكن تغييره)' ))
    ; __line = 1614
    ; __append("\n                                                            </small>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label class=\"checkbox-label\">\n                                                              <input type=\"checkbox\" name=\"active\" ")
    ; __line = 1619
    ; __append(escapeFn( policy.active===1
                                                                ? 'checked' : '' ))
    ; __line = 1620
    ; __append(">\n                                                              <span>\n                                                                ")
    ; __line = 1622
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Active'
                                                                  : 'نشط' ))
    ; __line = 1623
    ; __append("\n                                                              </span>\n                                                            </label>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              ")
    ; __line = 1631
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'Title (Arabic)' : 'العنوان (عربي)' ))
    ; __line = 1632
    ; __append("\n                                                            </label>\n                                                            <input type=\"text\" name=\"title_ar\"\n                                                              value=\"")
    ; __line = 1635
    ; __append(escapeFn( policy.title_ar || '' ))
    ; __append("\" required>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              ")
    ; __line = 1639
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'Title (English)' : 'العنوان (إنجليزي)' ))
    ; __line = 1640
    ; __append("\n                                                            </label>\n                                                            <input type=\"text\" name=\"title_en\"\n                                                              value=\"")
    ; __line = 1643
    ; __append(escapeFn( policy.title_en || '' ))
    ; __append("\" required>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-row\">\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              ")
    ; __line = 1649
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'Content (Arabic)' : 'المحتوى (عربي)' ))
    ; __line = 1650
    ; __append("\n                                                            </label>\n                                                            <textarea name=\"content_ar\"\n                                                              rows=\"12\">")
    ; __line = 1653
    ; __append(escapeFn( policy.content_ar || '' ))
    ; __append("</textarea>\n                                                          </div>\n                                                          <div class=\"form-group\">\n                                                            <label>\n                                                              ")
    ; __line = 1657
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'Content (English)' : 'المحتوى (إنجليزي)' ))
    ; __line = 1658
    ; __append("\n                                                            </label>\n                                                            <textarea name=\"content_en\"\n                                                              rows=\"12\">")
    ; __line = 1661
    ; __append(escapeFn( policy.content_en || '' ))
    ; __append("</textarea>\n                                                          </div>\n                                                        </div>\n                                                        <div class=\"form-actions admin-flex admin-mt-3\"\n                                                          style=\"gap: 1rem;\">\n                                                          <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                            ")
    ; __line = 1667
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save Policy'
                                                              : 'حفظ السياسة' ))
    ; __line = 1668
    ; __append("\n                                                          </button>\n                                                          <a href=\"/policy/")
    ; __line = 1670
    ; __append(escapeFn( policy.slug ))
    ; __append("\" target=\"_blank\"\n                                                            class=\"btn-premium btn-secondary\">\n                                                            ")
    ; __line = 1672
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'View Page'
                                                              : 'عرض الصفحة' ))
    ; __line = 1673
    ; __append("\n                                                          </a>\n                                                          <button type=\"button\" class=\"btn-premium btn-delete\"\n                                                            onclick=\"deletePolicy(")
    ; __line = 1676
    ; __append(escapeFn( policy.id ))
    ; __append(")\">\n                                                            ")
    ; __line = 1677
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Delete'
                                                              : 'حذف' ))
    ; __line = 1678
    ; __append("\n                                                          </button>\n                                                        </div>\n                                                      </form>\n                                                    </div>\n                                                    ")
    ; __line = 1683
    ;  }); 
    ; __append("\n                                                </div>\n                                                ")
    ; __line = 1685
    ;  } else { 
    ; __append("\n                                                  <p>\n                                                    ")
    ; __line = 1687
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'No policies found.'
                                                      : 'لا توجد سياسات.' ))
    ; __line = 1688
    ; __append("\n                                                  </p>\n                                                  ")
    ; __line = 1690
    ;  } 
    ; __append("\n\n                                                    ")
    ; __line = 1692
    ;  } else if (typeof view !=='undefined' && view==='pages' ) { 
    ; __append("\n                                                      <!-- About Us Editor -->\n                                                      <h1 class=\"admin-page-title\">\n                                                        ")
    ; __line = 1695
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                          ? 'Edit About Us Page' : 'تعديل صفحة من نحن' ))
    ; __line = 1696
    ; __append("\n                                                      </h1>\n\n                                                      <div class=\"about-editor\">\n                                                        <form action=\"/admin/about/save\" method=\"POST\"\n                                                          class=\"about-form\">\n                                                          <div class=\"form-row\">\n                                                            <div class=\"form-group\">\n                                                              <label for=\"title_ar\">\n                                                                ")
    ; __line = 1705
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                  ? 'Title (Arabic)' : 'العنوان (عربي)' ))
    ; __line = 1706
    ; __append("\n                                                              </label>\n                                                              <input type=\"text\" id=\"title_ar\" name=\"title_ar\"\n                                                                value=\"")
    ; __line = 1709
    ; __append(escapeFn( typeof page !== 'undefined' && page ? page.title_ar : '' ))
    ; __append("\"\n                                                                required>\n                                                            </div>\n                                                            <div class=\"form-group\">\n                                                              <label for=\"title_en\">\n                                                                ")
    ; __line = 1714
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                  ? 'Title (English)' : 'العنوان (إنجليزي)' ))
    ; __line = 1715
    ; __append("\n                                                              </label>\n                                                              <input type=\"text\" id=\"title_en\" name=\"title_en\"\n                                                                value=\"")
    ; __line = 1718
    ; __append(escapeFn( typeof page !== 'undefined' && page ? page.title_en : '' ))
    ; __append("\"\n                                                                required>\n                                                            </div>\n                                                          </div>\n                                                          <div class=\"form-row\">\n                                                            <div class=\"form-group\">\n                                                              <label for=\"content_ar\">\n                                                                ")
    ; __line = 1725
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                  ? 'Content (Arabic)' : 'المحتوى (عربي)' ))
    ; __line = 1726
    ; __append("\n                                                              </label>\n                                                              <textarea id=\"content_ar\" name=\"content_ar\" rows=\"10\"\n                                                                required>")
    ; __line = 1729
    ; __append(escapeFn( typeof page !== 'undefined' && page ? page.content_ar : '' ))
    ; __append("</textarea>\n                                                            </div>\n                                                            <div class=\"form-group\">\n                                                              <label for=\"content_en\">\n                                                                ")
    ; __line = 1733
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                  ? 'Content (English)' : 'المحتوى (إنجليزي)' ))
    ; __line = 1734
    ; __append("\n                                                              </label>\n                                                              <textarea id=\"content_en\" name=\"content_en\" rows=\"10\"\n                                                                required>")
    ; __line = 1737
    ; __append(escapeFn( typeof page !== 'undefined' && page ? page.content_en : '' ))
    ; __append("</textarea>\n                                                            </div>\n                                                          </div>\n                                                          <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                            ")
    ; __line = 1741
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Save'
                                                              : 'حفظ' ))
    ; __line = 1742
    ; __append("\n                                                          </button>\n                                                        </form>\n                                                      </div>\n\n                                                      ")
    ; __line = 1747
    ;  } else if (typeof view !=='undefined' && view==='admin-users' )
                                                        { 
    ; __line = 1748
    ; __append("\n                                                        <!-- Admin Users Management -->\n                                                        <h1 class=\"admin-page-title\">\n                                                          ")
    ; __line = 1751
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                            ? 'Admin Users Management' : 'إدارة المدراء' ))
    ; __line = 1752
    ; __append("\n                                                        </h1>\n\n                                                        <div class=\"add-admin-card\">\n                                                          <h2>\n                                                            ")
    ; __line = 1757
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                              ? 'Add New Admin' : 'إضافة مدير جديد' ))
    ; __line = 1758
    ; __append("\n                                                          </h2>\n                                                          <form action=\"/admin/admin-users/add\" method=\"POST\"\n                                                            class=\"admin-user-form\">\n                                                            <div class=\"form-row\">\n                                                              <div class=\"form-group\">\n                                                                <label for=\"username\">\n                                                                  ")
    ; __line = 1765
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Username' : 'اسم المستخدم' ))
    ; __line = 1766
    ; __append("\n                                                                </label>\n                                                                <input type=\"text\" id=\"username\" name=\"username\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"email\">\n                                                                  ")
    ; __line = 1773
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Email'
                                                                    : 'البريد الإلكتروني' ))
    ; __line = 1774
    ; __append("\n                                                                </label>\n                                                                <input type=\"email\" id=\"email\" name=\"email\" required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"password\">\n                                                                  ")
    ; __line = 1780
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Password' : 'كلمة المرور' ))
    ; __line = 1781
    ; __append("\n                                                                </label>\n                                                                <input type=\"password\" id=\"password\" name=\"password\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label for=\"role\">\n                                                                  ")
    ; __line = 1788
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Role'
                                                                    : 'الدور' ))
    ; __line = 1789
    ; __append("\n                                                                </label>\n                                                                <select id=\"role\" name=\"role\" required>\n                                                                  <option value=\"superadmin\">Superadmin</option>\n                                                                  <option value=\"manager\">Manager</option>\n                                                                  <option value=\"orders\">Orders</option>\n                                                                  <option value=\"products\">Products</option>\n                                                                  <option value=\"support\">Support</option>\n                                                                  <option value=\"discounts\">Discounts</option>\n                                                                </select>\n                                                              </div>\n                                                            </div>\n                                                            <button type=\"submit\" class=\"btn-premium btn-save\">\n                                                              ")
    ; __line = 1802
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Add'
                                                                : 'إضافة' ))
    ; __line = 1803
    ; __append("\n                                                            </button>\n                                                          </form>\n                                                        </div>\n\n                                                        <div class=\"admin-users-list\">\n                                                          <h2>\n                                                            ")
    ; __line = 1810
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Admin Users'
                                                              : 'المدراء' ))
    ; __line = 1811
    ; __append("\n                                                          </h2>\n                                                          ")
    ; __line = 1813
    ;  if (typeof adminUsers !=='undefined' && adminUsers.length>
                                                            0) { 
    ; __line = 1814
    ; __append("\n                                                            <div class=\"admin-users-table\">\n                                                              <table>\n                                                                <thead>\n                                                                  <tr>\n                                                                    <th>\n                                                                      ")
    ; __line = 1820
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Username' : 'اسم المستخدم' ))
    ; __line = 1821
    ; __append("\n                                                                    </th>\n                                                                    <th>\n                                                                      ")
    ; __line = 1824
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Email' : 'البريد' ))
    ; __line = 1825
    ; __append("\n                                                                    </th>\n                                                                    <th>\n                                                                      ")
    ; __line = 1828
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Role' : 'الدور' ))
    ; __line = 1829
    ; __append("\n                                                                    </th>\n                                                                    <th>\n                                                                      ")
    ; __line = 1832
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Status' : 'الحالة' ))
    ; __line = 1833
    ; __append("\n                                                                    </th>\n                                                                    <th>\n                                                                      ")
    ; __line = 1836
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Actions' : 'إجراءات' ))
    ; __line = 1837
    ; __append("\n                                                                    </th>\n                                                                  </tr>\n                                                                </thead>\n                                                                <tbody>\n                                                                  ")
    ; __line = 1842
    ;  adminUsers.forEach(admin=> { 
    ; __append("\n                                                                    <tr>\n                                                                      <td>\n                                                                        ")
    ; __line = 1845
    ; __append(escapeFn( admin.username ))
    ; __append("\n                                                                      </td>\n                                                                      <td>\n                                                                        ")
    ; __line = 1848
    ; __append(escapeFn( admin.email ))
    ; __append("\n                                                                      </td>\n                                                                      <td>\n                                                                        ")
    ; __line = 1851
    ; __append(escapeFn( admin.role ))
    ; __append("\n                                                                      </td>\n                                                                      <td>\n                                                                        <span\n                                                                          class=\"status-badge ")
    ; __line = 1855
    ; __append(escapeFn( admin.is_active ? 'status-active' : 'status-inactive' ))
    ; __append("\">\n                                                                          ")
    ; __line = 1856
    ; __append(escapeFn( admin.is_active ? (typeof lang
                                                                            !=='undefined' && lang==='en' ? 'Active'
                                                                            : 'نشط' ) : (typeof lang !=='undefined' &&
                                                                            lang==='en' ? 'Inactive' : 'غير نشط' ) ))
    ; __line = 1859
    ; __append("\n                                                                        </span>\n                                                                      </td>\n                                                                      <td>\n                                                                        <button\n                                                                          onclick=\"toggleAdminStatus(")
    ; __line = 1864
    ; __append(escapeFn( admin.id ))
    ; __append(")\"\n                                                                          class=\"btn-premium btn-toggle\">\n                                                                          ")
    ; __line = 1866
    ; __append(escapeFn( admin.is_active ? (typeof lang
                                                                            !=='undefined' && lang==='en' ? 'Deactivate'
                                                                            : 'تعطيل' ) : (typeof lang !=='undefined' &&
                                                                            lang==='en' ? 'Activate' : 'تفعيل' ) ))
    ; __line = 1869
    ; __append("\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"changeAdminUsername(")
    ; __line = 1872
    ; __append(escapeFn( admin.id ))
    ; __append(", '")
    ; __append(escapeFn( (admin.username || '').replace(/'/g, "
                                                                          \\'") ))
    ; __line = 1873
    ; __append("')\" class=\"btn-premium btn-secondary\">\n                                                                          ")
    ; __line = 1874
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                            ? 'Change Username' : 'تغيير اسم المستخدم'
                                                                            ))
    ; __line = 1876
    ; __append("\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"changeAdminPassword(")
    ; __line = 1879
    ; __append(escapeFn( admin.id ))
    ; __append(")\"\n                                                                          class=\"btn-premium btn-save\">\n                                                                          ")
    ; __line = 1881
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                            ? 'Change Password' : 'تغيير كلمة المرور' ))
    ; __line = 1882
    ; __append("\n                                                                        </button>\n                                                                        <button\n                                                                          onclick=\"resetAdminPassword(")
    ; __line = 1885
    ; __append(escapeFn( admin.id ))
    ; __append(")\"\n                                                                          class=\"btn-premium btn-secondary\">\n                                                                          ")
    ; __line = 1887
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                            ? 'Reset Password'
                                                                            : 'إعادة تعيين كلمة المرور' ))
    ; __line = 1889
    ; __append("\n                                                                        </button>\n                                                                        ")
    ; __line = 1891
    ;  if (typeof adminId !=='undefined' && adminId
                                                                          && admin.id !==adminId) { 
    ; __line = 1892
    ; __append("\n                                                                          <button\n                                                                            onclick=\"deleteAdmin(")
    ; __line = 1894
    ; __append(escapeFn( admin.id ))
    ; __append(", '")
    ; __append(escapeFn( (admin.username || '').replace(/'/g, "
                                                                            \\'") ))
    ; __line = 1895
    ; __append("')\" class=\"btn-premium btn-delete\">\n                                                                            ")
    ; __line = 1896
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                              ? 'Delete' : 'حذف' ))
    ; __line = 1897
    ; __append("\n                                                                          </button>\n                                                                          ")
    ; __line = 1899
    ;  } 
    ; __append("\n                                                                      </td>\n                                                                    </tr>\n                                                                    ")
    ; __line = 1902
    ;  }); 
    ; __append("\n                                                                </tbody>\n                                                              </table>\n                                                            </div>\n                                                            ")
    ; __line = 1906
    ;  } else { 
    ; __append("\n                                                              <p>\n                                                                ")
    ; __line = 1908
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                  ? 'No admin users' : 'لا يوجد مدراء' ))
    ; __line = 1909
    ; __append("\n                                                              </p>\n                                                              ")
    ; __line = 1911
    ;  } 
    ; __append("\n                                                        </div>\n\n                                                        ")
    ; __line = 1914
    ;  } else if (typeof view !=='undefined' && view==='products' )
                                                          { 
    ; __line = 1915
    ; __append("\n                                                          <h2 class=\"section-title\">\n                                                            ")
    ; __line = 1917
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                              ? 'Product Management' : 'إدارة المنتجات' ))
    ; __line = 1918
    ; __append("\n                                                          </h2>\n                                                          <div class=\"admin-form-card\">\n                                                            <form action=\"/admin/products/add\" method=\"POST\"\n                                                              class=\"admin-form-grid\">\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  ")
    ; __line = 1925
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Product Name' : 'اسم المنتج' ))
    ; __line = 1926
    ; __append("\n                                                                </label>\n                                                                <input type=\"text\" name=\"name\" class=\"admin-input\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  ")
    ; __line = 1933
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Price'
                                                                    : 'السعر' ))
    ; __line = 1934
    ; __append("\n                                                                </label>\n                                                                <input type=\"number\" name=\"price\" class=\"admin-input\"\n                                                                  required>\n                                                              </div>\n                                                              <div class=\"form-group\">\n                                                                <label class=\"admin-label\">\n                                                                  ")
    ; __line = 1941
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Category' : 'الفئة' ))
    ; __line = 1942
    ; __append("\n                                                                </label>\n                                                                <select name=\"category\" class=\"admin-select\">\n                                                                  <option value=\"games\">Games</option>\n                                                                  <option value=\"cards\">Cards</option>\n                                                                  <option value=\"services\">Services</option>\n                                                                </select>\n                                                              </div>\n                                                              <div class=\"form-group full-width\">\n                                                                <button type=\"submit\" class=\"admin-btn btn-primary\">\n                                                                  <i class=\"fas fa-plus\"></i>\n                                                                  ")
    ; __line = 1953
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Add Product' : 'إضافة منتج' ))
    ; __line = 1954
    ; __append("\n                                                                </button>\n                                                              </div>\n                                                            </form>\n                                                          </div>\n\n                                                          <div class=\"table-responsive-wrapper mt-4\">\n                                                            <table class=\"admin-table\">\n                                                              <thead>\n                                                                <tr>\n                                                                  <th>\n                                                                    ")
    ; __line = 1965
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                      ? 'Name' : 'الاسم' ))
    ; __line = 1966
    ; __append("\n                                                                  </th>\n                                                                  <th>\n                                                                    ")
    ; __line = 1969
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                      ? 'Category' : 'الفئة' ))
    ; __line = 1970
    ; __append("\n                                                                  </th>\n                                                                  <th>\n                                                                    ")
    ; __line = 1973
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                      ? 'Price' : 'السعر' ))
    ; __line = 1974
    ; __append("\n                                                                  </th>\n                                                                  <th>\n                                                                    ")
    ; __line = 1977
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                      ? 'Status' : 'الحالة' ))
    ; __line = 1978
    ; __append("\n                                                                  </th>\n                                                                  <th>\n                                                                    ")
    ; __line = 1981
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                      ? 'Actions' : 'الإجراءات' ))
    ; __line = 1982
    ; __append("\n                                                                  </th>\n                                                                </tr>\n                                                              </thead>\n                                                              <tbody>\n                                                                ")
    ; __line = 1987
    ;  if (products && products.length> 0) { 
    ; __append("\n                                                                  ")
    ; __line = 1988
    ;  products.forEach(product=> { 
    ; __append("\n                                                                    <tr>\n                                                                      <td>\n                                                                        ")
    ; __line = 1991
    ; __append(escapeFn( product.name ))
    ; __append("\n                                                                      </td>\n                                                                      <td><span class=\"badge badge-outline-cyan\">\n                                                                          ")
    ; __line = 1994
    ; __append(escapeFn( product.category ))
    ; __append("\n                                                                        </span></td>\n                                                                      <td class=\"price-cell\">\n                                                                        ")
    ; __line = 1997
    ; __append(escapeFn( product.price ))
    ; __append("\n                                                                      </td>\n                                                                      <td>\n                                                                        <span\n                                                                          class=\"badge badge-")
    ; __line = 2001
    ; __append(escapeFn( product.stock > 0 ? 'success' : 'danger' ))
    ; __append("\">\n                                                                          ")
    ; __line = 2002
    ; __append(escapeFn( product.stock> 0 ? 'In Stock' : 'Out of
                                                                            Stock' ))
    ; __line = 2003
    ; __append("\n                                                                        </span>\n                                                                      </td>\n                                                                      <td>\n                                                                        <div class=\"table-actions\">\n                                                                          <button class=\"btn-action btn-sm\"\n                                                                            onclick=\"editProduct('")
    ; __line = 2009
    ; __append(escapeFn( product.id ))
    ; __append("')\">\n                                                                            <i class=\"fas fa-edit\"></i>\n                                                                          </button>\n                                                                          <button class=\"btn-action btn-sm btn-danger\"\n                                                                            onclick=\"deleteProduct('")
    ; __line = 2013
    ; __append(escapeFn( product.id ))
    ; __append("')\">\n                                                                            <i class=\"fas fa-trash\"></i>\n                                                                          </button>\n                                                                        </div>\n                                                                      </td>\n                                                                    </tr>\n                                                                    ")
    ; __line = 2019
    ;  }) 
    ; __append("\n                                                                      ")
    ; __line = 2020
    ;  } 
    ; __append("\n                                                              </tbody>\n                                                            </table>\n                                                          </div>\n                                                          ")
    ; __line = 2024
    ;  } else if (typeof view !=='undefined' && view==='users' ) {
                                                            
    ; __line = 2025
    ; __append("\n                                                            <!-- Users Management -->\n                                                            <h1 class=\"admin-page-title\">\n                                                              ")
    ; __line = 2028
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                ? 'Users Management' : 'إدارة المستخدمين' ))
    ; __line = 2029
    ; __append("\n                                                            </h1>\n\n                                                            <div class=\"admin-filters\">\n                                                              <form method=\"GET\" action=\"/admin\" class=\"filter-form\">\n                                                                <input type=\"hidden\" name=\"view\" value=\"users\">\n                                                                <input type=\"text\" name=\"q\"\n                                                                  placeholder=\"")
    ; __line = 2036
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' ))
    ; __append("\"\n                                                                  value=\"")
    ; __line = 2037
    ; __append(escapeFn( typeof search !== 'undefined' ? search : '' ))
    ; __append("\"\n                                                                  class=\"search-input\">\n                                                                <button type=\"submit\" class=\"btn-filter\">\n                                                                  ")
    ; __line = 2040
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'Search' : 'بحث' ))
    ; __line = 2041
    ; __append("\n                                                                </button>\n                                                              </form>\n                                                            </div>\n\n                                                            ")
    ; __line = 2046
    ;  if (typeof users !=='undefined' && users.length> 0) { 
    ; __append("\n                                                              <div class=\"table-responsive-wrapper\">\n                                                                <table class=\"admin-table\">\n                                                                  <thead>\n                                                                    <tr>\n                                                                      <th class=\"admin-min-w-60\">ID</th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        ")
    ; __line = 2053
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Name' : 'الاسم' ))
    ; __line = 2054
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-180\">\n                                                                        ")
    ; __line = 2057
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Email' : 'البريد' ))
    ; __line = 2058
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        ")
    ; __line = 2061
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Phone' : 'الهاتف' ))
    ; __line = 2062
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-100\">\n                                                                        ")
    ; __line = 2065
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Wallet Balance' : 'رصيد المحفظة' ))
    ; __line = 2066
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        ")
    ; __line = 2069
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Status' : 'الحالة' ))
    ; __line = 2070
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-120\">\n                                                                        ")
    ; __line = 2073
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Created' : 'تاريخ الإنشاء' ))
    ; __line = 2074
    ; __append("\n                                                                      </th>\n                                                                      <th class=\"admin-min-w-350\">\n                                                                        ")
    ; __line = 2077
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                          ? 'Actions' : 'الإجراءات' ))
    ; __line = 2078
    ; __append("\n                                                                      </th>\n                                                                    </tr>\n                                                                  </thead>\n                                                                  <tbody>\n                                                                    ")
    ; __line = 2083
    ;  users.forEach(user=> { 
    ; __append("\n                                                                      <tr>\n                                                                        <td>\n                                                                          ")
    ; __line = 2086
    ; __append(escapeFn( user.id ))
    ; __append("\n                                                                        </td>\n                                                                        <td>\n                                                                          ")
    ; __line = 2089
    ; __append(escapeFn( user.name || '—' ))
    ; __append("\n                                                                        </td>\n                                                                        <td>\n                                                                          ")
    ; __line = 2092
    ; __append(escapeFn( user.email || '—' ))
    ; __append("\n                                                                        </td>\n                                                                        <td>\n                                                                          ")
    ; __line = 2095
    ; __append(escapeFn( user.phone || '—' ))
    ; __append("\n                                                                        </td>\n                                                                        <td>\n                                                                          <strong class=\"admin-text-success\">\n                                                                            ")
    ; __line = 2099
    ; __append(escapeFn( typeof user.store_credit !=='undefined' ?
                                                                              parseFloat(user.store_credit ||
                                                                              0).toFixed(2) : '0.00' ))
    ; __line = 2101
    ; __append(" JD\n                                                                          </strong>\n                                                                        </td>\n                                                                        <td>\n                                                                          <span\n                                                                            class=\"badge badge-")
    ; __line = 2106
    ; __append(escapeFn( user.is_banned ? 'danger' : (user.is_verified ? 'success' : 'secondary') ))
    ; __append("\">\n                                                                            ")
    ; __line = 2107
    ;  if (user.is_banned) { 
    ; __append("\n                                                                              ")
    ; __line = 2108
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                lang==='en' ? 'Banned' : 'محظور' ))
    ; __line = 2109
    ; __append("\n                                                                                ")
    ; __line = 2110
    ;  } else if (user.is_verified) { 
    ; __append("\n                                                                                  ")
    ; __line = 2111
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                    lang==='en' ? 'Verified' : 'موثق' ))
    ; __line = 2112
    ; __append("\n                                                                                    ")
    ; __line = 2113
    ;  } else { 
    ; __append("\n                                                                                      ")
    ; __line = 2114
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en' ? 'Unverified'
                                                                                        : 'غير موثق' ))
    ; __line = 2116
    ; __append("\n                                                                                        ")
    ; __line = 2117
    ;  } 
    ; __append("\n                                                                          </span>\n                                                                        </td>\n                                                                        <td>\n                                                                          ")
    ; __line = 2121
    ; __line = 2123
    ; __append("\n                                                                            ")
    ; __line = 2124
    ; __append(escapeFn( new
                                                                              Date(user.created_at).toLocaleDateString()
                                                                              ))
    ; __line = 2126
    ; __append("\n                                                                        </td>\n                                                                        <td>\n                                                                          <div class=\"admin-flex admin-gap-1\">\n                                                                            <button\n                                                                              onclick=\"showWalletModal(")
    ; __line = 2131
    ; __append(escapeFn( user.id ))
    ; __append(", '")
    ; __append(escapeFn( (user.name || user.email || '').replace(/'/g, "
                                                                              \\'") ))
    ; __line = 2132
    ; __append("', ")
    ; __append(escapeFn( typeof user.store_credit
                                                                                !=='undefined' ?
                                                                                parseFloat(user.store_credit ||
                                                                                0).toFixed(2) : '0.00' ))
    ; __line = 2135
    ; __append(")\"\n                                                                                class=\"btn-premium btn-wallet\">\n                                                                                ")
    ; __line = 2137
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                  lang==='en' ? 'Manage Wallet'
                                                                                  : 'إدارة المحفظة' ))
    ; __line = 2139
    ; __append("\n                                                                            </button>\n                                                                            ")
    ; __line = 2141
    ;  if (user.is_banned) { 
    ; __append("\n                                                                              <button\n                                                                                onclick=\"unbanUser(")
    ; __line = 2143
    ; __append(escapeFn( user.id ))
    ; __append(")\"\n                                                                                class=\"btn-premium btn-activate\">\n                                                                                ")
    ; __line = 2145
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                  lang==='en' ? 'Unban' : 'إلغاء الحظر'
                                                                                  ))
    ; __line = 2147
    ; __append("\n                                                                              </button>\n                                                                              ")
    ; __line = 2149
    ;  } else { 
    ; __append("\n                                                                                <button\n                                                                                  onclick=\"banUser(")
    ; __line = 2151
    ; __append(escapeFn( user.id ))
    ; __append(")\"\n                                                                                  class=\"btn-premium btn-deactivate\">\n                                                                                  ")
    ; __line = 2153
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                    lang==='en' ? 'Ban' : 'حظر' ))
    ; __line = 2154
    ; __append("\n                                                                                </button>\n                                                                                ")
    ; __line = 2156
    ;  } 
    ; __append("\n                                                                                  <button\n                                                                                    onclick=\"deleteUser(")
    ; __line = 2158
    ; __append(escapeFn( user.id ))
    ; __append(", '")
    ; __append(escapeFn( (user.name || user.email || '').replace(/'/g, "
                                                                                    \\'") ))
    ; __line = 2159
    ; __append("')\"\n                                                                                    class=\"btn-premium btn-delete\">\n                                                                                    ")
    ; __line = 2161
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'Delete' : 'حذف' ))
    ; __line = 2162
    ; __append("\n                                                                                  </button>\n                                                                                  <button\n                                                                                    onclick=\"resetUserPassword(")
    ; __line = 2165
    ; __append(escapeFn( user.id ))
    ; __append(", '")
    ; __append(escapeFn( (user.email || '').replace(/'/g, "
                                                                                    \\'") ))
    ; __line = 2166
    ; __append("')\"\n                                                                                    class=\"btn-premium btn-secondary\">\n                                                                                    ")
    ; __line = 2168
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'Reset Password'
                                                                                      : 'إعادة تعيين كلمة المرور' ))
    ; __line = 2170
    ; __append("\n                                                                                  </button>\n                                                                          </div>\n                                                                        </td>\n                                                                      </tr>\n                                                                      ")
    ; __line = 2175
    ;  }); 
    ; __append("\n                                                                  </tbody>\n                                                                </table>\n                                                              </div>\n                                                              ")
    ; __line = 2179
    ;  } else { 
    ; __append("\n                                                                <p>\n                                                                  ")
    ; __line = 2181
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                    ? 'No users found' : 'لا يوجد مستخدمين' ))
    ; __line = 2182
    ; __append("\n                                                                </p>\n                                                                ")
    ; __line = 2184
    ;  } 
    ; __append("\n\n                                                                  ")
    ; __line = 2186
    ;  } else if (typeof view !=='undefined' &&
                                                                    view==='notifications' ) { 
    ; __line = 2187
    ; __append("\n                                                                    <!-- Send Notifications -->\n                                                                    <h1 class=\"admin-page-title\">\n                                                                      ")
    ; __line = 2190
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
                                                                        ? 'Send Notifications' : 'إرسال إشعارات' ))
    ; __line = 2191
    ; __append("\n                                                                    </h1>\n\n                                                                    ")
    ; __line = 2194
    ;  if (typeof success !=='undefined' && success) {
                                                                      
    ; __line = 2195
    ; __append("\n                                                                      <div class=\"success-message\">\n                                                                        ")
    ; __line = 2197
    ; __append(escapeFn( decodeURIComponent(success) ))
    ; __append("\n                                                                      </div>\n                                                                      ")
    ; __line = 2199
    ;  } 
    ; __append("\n                                                                        ")
    ; __line = 2200
    ;  if (typeof error !=='undefined' && error) {
                                                                          
    ; __line = 2201
    ; __append("\n                                                                          <div class=\"error-message\">\n                                                                            ")
    ; __line = 2203
    ; __append(escapeFn( decodeURIComponent(error) ))
    ; __append("\n                                                                          </div>\n                                                                          ")
    ; __line = 2205
    ;  } 
    ; __append("\n\n                                                                            <div class=\"admin-card\">\n                                                                              <h2>\n                                                                                ")
    ; __line = 2209
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                  lang==='en'
                                                                                  ? 'Send Notification Email'
                                                                                  : 'إرسال بريد إشعار' ))
    ; __line = 2212
    ; __append("\n                                                                              </h2>\n                                                                              <form action=\"/admin/notifications/send\"\n                                                                                method=\"POST\" class=\"admin-form\">\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"target_group\">\n                                                                                    ")
    ; __line = 2218
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'Target Group'
                                                                                      : 'المجموعة المستهدفة' ))
    ; __line = 2220
    ; __append("\n                                                                                  </label>\n                                                                                  <select id=\"target_group\"\n                                                                                    name=\"target_group\"\n                                                                                    class=\"admin-select\" required>\n                                                                                    <option value=\"all\">\n                                                                                      ")
    ; __line = 2226
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en' ? 'All Users'
                                                                                        : 'جميع المستخدمين' ))
    ; __line = 2228
    ; __append("\n                                                                                    </option>\n                                                                                    <option value=\"marketing\">\n                                                                                      ")
    ; __line = 2231
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en'
                                                                                        ? 'Users with Marketing Enabled'
                                                                                        : 'المستخدمون مع تفعيل التسويق'
                                                                                        ))
    ; __line = 2235
    ; __append("\n                                                                                    </option>\n                                                                                    <option value=\"security\">\n                                                                                      ")
    ; __line = 2238
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en'
                                                                                        ? 'Users with Security Alerts Enabled'
                                                                                        : 'المستخدمون مع تفعيل تنبيهات الأمان'
                                                                                        ))
    ; __line = 2242
    ; __append("\n                                                                                    </option>\n                                                                                    <option value=\"orders\">\n                                                                                      ")
    ; __line = 2245
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en'
                                                                                        ? 'Users with Order Updates Enabled'
                                                                                        : 'المستخدمون مع تفعيل تحديثات الطلبات'
                                                                                        ))
    ; __line = 2249
    ; __append("\n                                                                                    </option>\n                                                                                  </select>\n                                                                                </div>\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"subject\">\n                                                                                    ")
    ; __line = 2255
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'Subject'
                                                                                      : 'الموضوع' ))
    ; __line = 2257
    ; __append("\n                                                                                  </label>\n                                                                                  <input type=\"text\" id=\"subject\"\n                                                                                    name=\"subject\" class=\"admin-input\"\n                                                                                    required\n                                                                                    placeholder=\"")
    ; __line = 2262
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter email subject...' : 'أدخل موضوع البريد...' ))
    ; __append("\">\n                                                                                </div>\n                                                                                <div class=\"form-group\">\n                                                                                  <label for=\"message\">\n                                                                                    ")
    ; __line = 2266
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'Message'
                                                                                      : 'الرسالة' ))
    ; __line = 2268
    ; __append("\n                                                                                  </label>\n                                                                                  <textarea id=\"message\" name=\"message\"\n                                                                                    rows=\"8\" class=\"admin-textarea\"\n                                                                                    required\n                                                                                    placeholder=\"")
    ; __line = 2273
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter message body...' : 'أدخل نص الرسالة...' ))
    ; __append("\"></textarea>\n                                                                                </div>\n                                                                                <button type=\"submit\"\n                                                                                  class=\"btn-premium\">\n                                                                                  ")
    ; __line = 2277
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                    lang==='en' ? 'Send Notification'
                                                                                    : 'إرسال الإشعار' ))
    ; __line = 2279
    ; __append("\n                                                                                </button>\n                                                                              </form>\n                                                                            </div>\n\n                                                                            ")
    ; __line = 2284
    ;  if (typeof notificationLogs
                                                                              !=='undefined' && notificationLogs.length>
                                                                              0) { 
    ; __line = 2286
    ; __append("\n                                                                              <div class=\"admin-orders-list\"\n                                                                                style=\"margin-top: 2rem;\">\n                                                                                <h2>\n                                                                                  ")
    ; __line = 2290
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                    lang==='en' ? 'Notification History'
                                                                                    : 'سجل الإشعارات' ))
    ; __line = 2292
    ; __append("\n                                                                                </h2>\n                                                                                <table class=\"admin-table\">\n                                                                                  <thead>\n                                                                                    <tr>\n                                                                                      <th>\n                                                                                        ")
    ; __line = 2298
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Date'
                                                                                          : 'التاريخ' ))
    ; __line = 2300
    ; __append("\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        ")
    ; __line = 2303
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Target Group'
                                                                                          : 'المجموعة المستهدفة' ))
    ; __line = 2305
    ; __append("\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        ")
    ; __line = 2308
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Subject'
                                                                                          : 'الموضوع' ))
    ; __line = 2310
    ; __append("\n                                                                                      </th>\n                                                                                      <th>\n                                                                                        ")
    ; __line = 2313
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Recipients'
                                                                                          : 'المستلمون' ))
    ; __line = 2315
    ; __append("\n                                                                                      </th>\n                                                                                    </tr>\n                                                                                  </thead>\n                                                                                  <tbody>\n                                                                                    ")
    ; __line = 2320
    ;  notificationLogs.forEach(log=>
                                                                                      { 
    ; __line = 2321
    ; __append("\n                                                                                      <tr>\n                                                                                        <td>\n                                                                                          ")
    ; __line = 2324
    ; __append(escapeFn( new
                                                                                            Date(log.created_at).toLocaleString()
                                                                                            ))
    ; __line = 2326
    ; __append("\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          ")
    ; __line = 2329
    ;  if
                                                                                            (log.target_group==='all' )
                                                                                            { 
    ; __line = 2331
    ; __append("\n                                                                                            ")
    ; __line = 2332
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en' ? 'All Users'
                                                                                              : 'جميع المستخدمين' ))
    ; __line = 2335
    ; __append("\n                                                                                              ")
    ; __line = 2336
    ;  } else if
                                                                                                (log.target_group==='marketing'
                                                                                                ) { 
    ; __line = 2338
    ; __append("\n                                                                                                ")
    ; __line = 2339
    ; __append(escapeFn( typeof lang
                                                                                                  !=='undefined' &&
                                                                                                  lang==='en'
                                                                                                  ? 'Marketing Enabled'
                                                                                                  : 'تفعيل التسويق' ))
    ; __line = 2343
    ; __append("\n                                                                                                  ")
    ; __line = 2344
    ;  } else if
                                                                                                    (log.target_group==='security'
                                                                                                    ) { 
    ; __line = 2346
    ; __append("\n                                                                                                    ")
    ; __line = 2347
    ; __append(escapeFn( typeof lang
                                                                                                      !=='undefined' &&
                                                                                                      lang==='en'
                                                                                                      ? 'Security Alerts Enabled'
                                                                                                      : 'تفعيل تنبيهات الأمان'
                                                                                                      ))
    ; __line = 2352
    ; __append("\n                                                                                                      ")
    ; __line = 2353
    ;  } else if
                                                                                                        (log.target_group==='orders'
                                                                                                        ) { 
    ; __line = 2355
    ; __append("\n                                                                                                        ")
    ; __line = 2356
    ; __append(escapeFn( typeof lang
                                                                                                          !=='undefined'
                                                                                                          && lang==='en'
                                                                                                          ? 'Order Updates Enabled'
                                                                                                          : 'تفعيل تحديثات الطلبات'
                                                                                                          ))
    ; __line = 2361
    ; __append("\n                                                                                                          ")
    ; __line = 2362
    ;  } 
    ; __append("\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          ")
    ; __line = 2365
    ; __append(escapeFn( log.subject ))
    ; __append("\n                                                                                        </td>\n                                                                                        <td>\n                                                                                          ")
    ; __line = 2368
    ; __append(escapeFn( log.recipients_count ))
    ; __append("\n                                                                                        </td>\n                                                                                      </tr>\n                                                                                      ")
    ; __line = 2371
    ;  }); 
    ; __append("\n                                                                                  </tbody>\n                                                                                </table>\n                                                                              </div>\n                                                                              ")
    ; __line = 2375
    ;  } 
    ; __append("\n\n                                                                                ")
    ; __line = 2377
    ;  } else if (typeof view !=='undefined'
                                                                                  && view==='faqs' ) { 
    ; __line = 2378
    ; __append("\n                                                                                  <!-- FAQ Management -->\n                                                                                  <h1 class=\"admin-page-title\">\n                                                                                    ")
    ; __line = 2381
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                      lang==='en' ? 'FAQ Management'
                                                                                      : 'إدارة الأسئلة الشائعة' ))
    ; __line = 2383
    ; __append("\n                                                                                  </h1>\n\n                                                                                  <div class=\"admin-card\">\n                                                                                    <h2>\n                                                                                      ")
    ; __line = 2388
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en' ? 'Add New FAQ'
                                                                                        : 'إضافة سؤال جديد' ))
    ; __line = 2390
    ; __append("\n                                                                                    </h2>\n                                                                                    <form action=\"/admin/faqs/add\"\n                                                                                      method=\"POST\" class=\"admin-form\">\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"question_ar\">\n                                                                                            ")
    ; __line = 2397
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'Question (Arabic)'
                                                                                              : 'السؤال (عربي)' ))
    ; __line = 2401
    ; __append("\n                                                                                          </label>\n                                                                                          <input type=\"text\"\n                                                                                            id=\"question_ar\"\n                                                                                            name=\"question_ar\"\n                                                                                            class=\"admin-input\"\n                                                                                            required>\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"question_en\">\n                                                                                            ")
    ; __line = 2411
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'Question (English)'
                                                                                              : 'السؤال (إنجليزي)' ))
    ; __line = 2415
    ; __append("\n                                                                                          </label>\n                                                                                          <input type=\"text\"\n                                                                                            id=\"question_en\"\n                                                                                            name=\"question_en\"\n                                                                                            class=\"admin-input\"\n                                                                                            required>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"answer_ar\">\n                                                                                            ")
    ; __line = 2427
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'Answer (Arabic)'
                                                                                              : 'الجواب (عربي)' ))
    ; __line = 2431
    ; __append("\n                                                                                          </label>\n                                                                                          <textarea id=\"answer_ar\"\n                                                                                            name=\"answer_ar\" rows=\"4\"\n                                                                                            class=\"admin-textarea\"\n                                                                                            required></textarea>\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"answer_en\">\n                                                                                            ")
    ; __line = 2440
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'Answer (English)'
                                                                                              : 'الجواب (إنجليزي)' ))
    ; __line = 2444
    ; __append("\n                                                                                          </label>\n                                                                                          <textarea id=\"answer_en\"\n                                                                                            name=\"answer_en\" rows=\"4\"\n                                                                                            class=\"admin-textarea\"\n                                                                                            required></textarea>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <div class=\"form-row\">\n                                                                                        <div class=\"form-group\">\n                                                                                          <label for=\"display_order\">\n                                                                                            ")
    ; __line = 2455
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'Display Order'
                                                                                              : 'ترتيب العرض' ))
    ; __line = 2459
    ; __append("\n                                                                                          </label>\n                                                                                          <input type=\"number\"\n                                                                                            id=\"display_order\"\n                                                                                            name=\"display_order\"\n                                                                                            class=\"admin-input\"\n                                                                                            value=\"0\">\n                                                                                        </div>\n                                                                                        <div class=\"form-group\">\n                                                                                          <label class=\"checkbox-label\">\n                                                                                            <input type=\"checkbox\"\n                                                                                              name=\"active\" checked>\n                                                                                            <span>\n                                                                                              ")
    ; __line = 2472
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en' ? 'Active'
                                                                                                : 'نشط' ))
    ; __line = 2475
    ; __append("\n                                                                                            </span>\n                                                                                          </label>\n                                                                                        </div>\n                                                                                      </div>\n                                                                                      <button type=\"submit\"\n                                                                                        class=\"btn-premium\">\n                                                                                        ")
    ; __line = 2482
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Add FAQ'
                                                                                          : 'إضافة' ))
    ; __line = 2484
    ; __append("\n                                                                                      </button>\n                                                                                    </form>\n                                                                                  </div>\n\n                                                                                  <div class=\"faqs-list\">\n                                                                                    <h2>\n                                                                                      ")
    ; __line = 2491
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en' ? 'FAQs'
                                                                                        : 'الأسئلة الشائعة' ))
    ; __line = 2493
    ; __append("\n                                                                                    </h2>\n                                                                                    ")
    ; __line = 2495
    ;  if (typeof faqs !=='undefined' &&
                                                                                      faqs.length> 0) { 
    ; __line = 2496
    ; __append("\n                                                                                      ")
    ; __line = 2497
    ;  faqs.forEach(faq=> { 
    ; __append("\n                                                                                        <div class=\"admin-card\">\n                                                                                          <form\n                                                                                            action=\"/admin/faqs/")
    ; __line = 2500
    ; __append(escapeFn( faq.id ))
    ; __append("/edit\"\n                                                                                            method=\"POST\"\n                                                                                            class=\"admin-form\">\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  ")
    ; __line = 2506
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Question (Arabic)'
                                                                                                    : 'السؤال (عربي)' ))
    ; __line = 2510
    ; __append("\n                                                                                                </label>\n                                                                                                <input type=\"text\"\n                                                                                                  name=\"question_ar\"\n                                                                                                  value=\"")
    ; __line = 2514
    ; __append(escapeFn( faq.question_ar ))
    ; __append("\"\n                                                                                                  required>\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  ")
    ; __line = 2519
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Question (English)'
                                                                                                    : 'السؤال (إنجليزي)'
                                                                                                    ))
    ; __line = 2524
    ; __append("\n                                                                                                </label>\n                                                                                                <input type=\"text\"\n                                                                                                  name=\"question_en\"\n                                                                                                  value=\"")
    ; __line = 2528
    ; __append(escapeFn( faq.question_en ))
    ; __append("\"\n                                                                                                  required>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  ")
    ; __line = 2535
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Answer (Arabic)'
                                                                                                    : 'الجواب (عربي)' ))
    ; __line = 2539
    ; __append("\n                                                                                                </label>\n                                                                                                <textarea\n                                                                                                  name=\"answer_ar\"\n                                                                                                  rows=\"3\"\n                                                                                                  required>")
    ; __line = 2544
    ; __append(escapeFn( faq.answer_ar ))
    ; __append("</textarea>\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  ")
    ; __line = 2548
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Answer (English)'
                                                                                                    : 'الجواب (إنجليزي)'
                                                                                                    ))
    ; __line = 2553
    ; __append("\n                                                                                                </label>\n                                                                                                <textarea\n                                                                                                  name=\"answer_en\"\n                                                                                                  rows=\"3\"\n                                                                                                  required>")
    ; __line = 2558
    ; __append(escapeFn( faq.answer_en ))
    ; __append("</textarea>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-row\">\n                                                                                              <div class=\"form-group\">\n                                                                                                <label>\n                                                                                                  ")
    ; __line = 2564
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Display Order'
                                                                                                    : 'ترتيب العرض' ))
    ; __line = 2568
    ; __append("\n                                                                                                </label>\n                                                                                                <input type=\"number\"\n                                                                                                  name=\"display_order\"\n                                                                                                  value=\"")
    ; __line = 2572
    ; __append(escapeFn( faq.display_order ))
    ; __append("\">\n                                                                                              </div>\n                                                                                              <div class=\"form-group\">\n                                                                                                <label\n                                                                                                  class=\"checkbox-label\">\n                                                                                                  <input type=\"checkbox\"\n                                                                                                    name=\"active\"\n                                                                                                    ")
    ; __line = 2579
    ; __append(escapeFn( faq.active===1
                                                                                                    ? 'checked' : '' ))
    ; __line = 2580
    ; __append(">\n                                                                                                  <span>\n                                                                                                    ")
    ; __line = 2582
    ; __append(escapeFn( typeof lang
                                                                                                      !=='undefined' &&
                                                                                                      lang==='en'
                                                                                                      ? 'Active' : 'نشط'
                                                                                                      ))
    ; __line = 2586
    ; __append("\n                                                                                                  </span>\n                                                                                                </label>\n                                                                                              </div>\n                                                                                            </div>\n                                                                                            <div class=\"form-actions\">\n                                                                                              <button type=\"submit\"\n                                                                                                class=\"btn-save\">\n                                                                                                ")
    ; __line = 2594
    ; __append(escapeFn( typeof lang
                                                                                                  !=='undefined' &&
                                                                                                  lang==='en' ? 'Save'
                                                                                                  : 'حفظ' ))
    ; __line = 2597
    ; __append("\n                                                                                              </button>\n                                                                                              <button type=\"button\"\n                                                                                                class=\"btn-delete\"\n                                                                                                onclick=\"deleteFAQ(")
    ; __line = 2601
    ; __append(escapeFn( faq.id ))
    ; __append(")\">\n                                                                                                ")
    ; __line = 2602
    ; __append(escapeFn( typeof lang
                                                                                                  !=='undefined' &&
                                                                                                  lang==='en' ? 'Delete'
                                                                                                  : 'حذف' ))
    ; __line = 2605
    ; __append("\n                                                                                              </button>\n                                                                                            </div>\n                                                                                          </form>\n                                                                                        </div>\n                                                                                        ")
    ; __line = 2610
    ;  }); 
    ; __append("\n                                                                                          ")
    ; __line = 2611
    ;  } else { 
    ; __append("\n                                                                                            <p>\n                                                                                              ")
    ; __line = 2613
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en' ? 'No FAQs'
                                                                                                : 'لا توجد أسئلة شائعة'
                                                                                                ))
    ; __line = 2617
    ; __append("\n                                                                                            </p>\n                                                                                            ")
    ; __line = 2619
    ;  } 
    ; __append("\n                                                                                  </div>\n\n                                                                                  ")
    ; __line = 2622
    ;  } else if (typeof view
                                                                                    !=='undefined' && view==='users' ) {
                                                                                    
    ; __line = 2624
    ; __append("\n                                                                                    <!-- Users Management -->\n                                                                                    <h1 class=\"admin-page-title\">\n                                                                                      ")
    ; __line = 2627
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                        lang==='en' ? 'Users Management'
                                                                                        : 'إدارة المستخدمين' ))
    ; __line = 2629
    ; __append("\n                                                                                    </h1>\n\n                                                                                    <div class=\"admin-filters\">\n                                                                                      <form method=\"GET\" action=\"/admin\"\n                                                                                        class=\"filter-form\">\n                                                                                        <input type=\"hidden\" name=\"view\"\n                                                                                          value=\"users\">\n                                                                                        <input type=\"text\" name=\"q\"\n                                                                                          placeholder=\"")
    ; __line = 2638
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' ))
    ; __append("\"\n                                                                                          value=\"")
    ; __line = 2639
    ; __append(escapeFn( typeof search !== 'undefined' ? search : '' ))
    ; __append("\"\n                                                                                          class=\"admin-input\">\n                                                                                        <button type=\"submit\"\n                                                                                          class=\"btn-premium\">\n                                                                                          ")
    ; __line = 2643
    ; __append(escapeFn( typeof lang !=='undefined'
                                                                                            && lang==='en' ? 'Search'
                                                                                            : 'بحث' ))
    ; __line = 2645
    ; __append("\n                                                                                        </button>\n                                                                                      </form>\n                                                                                    </div>\n\n                                                                                    <div class=\"admin-users-list\">\n                                                                                      <h2>\n                                                                                        ")
    ; __line = 2652
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en' ? 'Users'
                                                                                          : 'المستخدمون' ))
    ; __line = 2654
    ; __append("\n                                                                                      </h2>\n                                                                                      ")
    ; __line = 2656
    ;  if (typeof users !=='undefined'
                                                                                        && users.length> 0) { 
    ; __line = 2657
    ; __append("\n                                                                                        <div\n                                                                                          class=\"table-responsive-wrapper\">\n                                                                                          <table class=\"admin-table\">\n                                                                                            <thead>\n                                                                                              <tr>\n                                                                                                <th class=\"col-id\">\n                                                                                                  ")
    ; __line = 2664
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en' ? 'ID'
                                                                                                    : 'الرقم' ))
    ; __line = 2667
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2670
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en' ? 'Name'
                                                                                                    : 'الاسم' ))
    ; __line = 2673
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2676
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Email' : 'البريد'
                                                                                                    ))
    ; __line = 2680
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2683
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Phone' : 'الهاتف'
                                                                                                    ))
    ; __line = 2687
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2690
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Verified'
                                                                                                    : 'متحقق' ))
    ; __line = 2694
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2697
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Created'
                                                                                                    : 'تاريخ الإنشاء' ))
    ; __line = 2701
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2704
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Actions'
                                                                                                    : 'إجراءات' ))
    ; __line = 2708
    ; __append("\n                                                                                                </th>\n                                                                                              </tr>\n                                                                                            </thead>\n                                                                                            <tbody>\n                                                                                              ")
    ; __line = 2713
    ;  users.forEach(user=>
                                                                                                { 
    ; __line = 2714
    ; __append("\n                                                                                                <tr>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2717
    ; __append(escapeFn( user.id ))
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2720
    ; __append(escapeFn( user.name ))
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2723
    ; __append(escapeFn( user.email ))
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2726
    ; __append(escapeFn( user.phone || '-'
                                                                                                      ))
    ; __line = 2727
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <span\n                                                                                                      class=\"badge badge-")
    ; __line = 2731
    ; __append(escapeFn( user.is_verified ? 'success' : 'secondary' ))
    ; __append("\">\n                                                                                                      ")
    ; __line = 2732
    ; __append(escapeFn( user.is_verified
                                                                                                        ? (typeof lang
                                                                                                        !=='undefined'
                                                                                                        && lang==='en'
                                                                                                        ? 'Yes' : 'نعم'
                                                                                                        ) : (typeof lang
                                                                                                        !=='undefined'
                                                                                                        && lang==='en'
                                                                                                        ? 'No' : 'لا' )
                                                                                                        ))
    ; __line = 2741
    ; __append("\n                                                                                                    </span>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2745
    ; __append(escapeFn( new
                                                                                                      Date(user.created_at).toLocaleDateString()
                                                                                                      ))
    ; __line = 2747
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"admin-flex\">\n                                                                                                      <button\n                                                                                                        onclick=\"resetUserPassword(")
    ; __line = 2753
    ; __append(escapeFn( user.id ))
    ; __append(", '")
    ; __append(escapeFn( user.email ))
    ; __append("')\"\n                                                                                                        class=\"btn-premium btn-secondary\">\n                                                                                                        ")
    ; __line = 2755
    ; __append(escapeFn( typeof lang
                                                                                                          !=='undefined'
                                                                                                          && lang==='en'
                                                                                                          ? 'Reset Password'
                                                                                                          : 'إعادة تعيين كلمة المرور'
                                                                                                          ))
    ; __line = 2760
    ; __append("\n                                                                                                      </button>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                </tr>\n                                                                                                ")
    ; __line = 2765
    ;  }); 
    ; __append("\n                                                                                            </tbody>\n                                                                                          </table>\n                                                                                        </div>\n                                                                                        ")
    ; __line = 2769
    ;  } else { 
    ; __append("\n                                                                                          <p>\n                                                                                            ")
    ; __line = 2771
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en'
                                                                                              ? 'No users found'
                                                                                              : 'لا يوجد مستخدمون' ))
    ; __line = 2775
    ; __append("\n                                                                                          </p>\n                                                                                          ")
    ; __line = 2777
    ;  } 
    ; __append("\n                                                                                    </div>\n\n                                                                                    ")
    ; __line = 2780
    ;  } else { 
    ; __append("\n                                                                                      <!-- Orders Management -->\n                                                                                      <h1 class=\"admin-page-title\">\n                                                                                        ")
    ; __line = 2783
    ; __append(escapeFn( typeof lang !=='undefined' &&
                                                                                          lang==='en'
                                                                                          ? 'Orders Management'
                                                                                          : 'إدارة الطلبات' ))
    ; __line = 2786
    ; __append("\n                                                                                      </h1>\n\n                                                                                      <div class=\"admin-filters\">\n                                                                                        <form method=\"GET\"\n                                                                                          action=\"/admin\"\n                                                                                          class=\"admin-flex admin-gap-2\">\n                                                                                          <input type=\"hidden\"\n                                                                                            name=\"view\" value=\"orders\">\n                                                                                          <input type=\"text\" name=\"q\"\n                                                                                            placeholder=\"")
    ; __line = 2796
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Search by email or name...' : 'بحث بالبريد أو الاسم...' ))
    ; __append("\"\n                                                                                            value=\"")
    ; __line = 2797
    ; __append(escapeFn( typeof search !== 'undefined' ? search : '' ))
    ; __append("\"\n                                                                                            class=\"admin-input\">\n                                                                                          <select name=\"status\"\n                                                                                            class=\"admin-select\">\n                                                                                            <option value=\"\">\n                                                                                              ")
    ; __line = 2802
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en'
                                                                                                ? 'All Statuses'
                                                                                                : 'جميع الحالات' ))
    ; __line = 2806
    ; __append("\n                                                                                            </option>\n                                                                                            <option value=\"New\"\n                                                                                              ")
    ; __line = 2809
    ; __append(escapeFn( typeof statusFilter
                                                                                              !=='undefined' &&
                                                                                              statusFilter==='New'
                                                                                              ? 'selected' : '' ))
    ; __line = 2812
    ; __append(">New\n                                                                                            </option>\n                                                                                            <option value=\"2FA Done\"\n                                                                                              ")
    ; __line = 2815
    ; __append(escapeFn( typeof statusFilter
                                                                                              !=='undefined' &&
                                                                                              statusFilter==='2FA Done'
                                                                                              ? 'selected' : '' ))
    ; __line = 2818
    ; __append(">2FA\n                                                                                              Done</option>\n                                                                                            <option\n                                                                                              value=\"Under Processing\"\n                                                                                              ")
    ; __line = 2822
    ; __append(escapeFn( typeof statusFilter
                                                                                              !=='undefined' &&
                                                                                              statusFilter==='Under Processing'
                                                                                              ? 'selected' : '' ))
    ; __line = 2825
    ; __append(">\n                                                                                              ")
    ; __line = 2826
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en'
                                                                                                ? 'Under Processing'
                                                                                                : 'قيد التحضير' ))
    ; __line = 2830
    ; __append("\n                                                                                            </option>\n                                                                                            <option value=\"Delivered\"\n                                                                                              ")
    ; __line = 2833
    ; __append(escapeFn( typeof statusFilter
                                                                                              !=='undefined' &&
                                                                                              statusFilter==='Delivered'
                                                                                              ? 'selected' : '' ))
    ; __line = 2836
    ; __append("\n                                                                                              >Delivered</option>\n                                                                                            <option value=\"Closed\"\n                                                                                              ")
    ; __line = 2839
    ; __append(escapeFn( typeof statusFilter
                                                                                              !=='undefined' &&
                                                                                              statusFilter==='Closed'
                                                                                              ? 'selected' : '' ))
    ; __line = 2842
    ; __append("\n                                                                                              >Closed\n                                                                                            </option>\n                                                                                          </select>\n                                                                                          <select name=\"payment_status\"\n                                                                                            class=\"admin-select\">\n                                                                                            <option value=\"\">\n                                                                                              ")
    ; __line = 2849
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en'
                                                                                                ? 'All Payment Statuses'
                                                                                                : 'جميع حالات الدفع' ))
    ; __line = 2853
    ; __append("\n                                                                                            </option>\n                                                                                            <option value=\"Unpaid\"\n                                                                                              ")
    ; __line = 2856
    ; __append(escapeFn( typeof paymentFilter
                                                                                              !=='undefined' &&
                                                                                              paymentFilter==='Unpaid'
                                                                                              ? 'selected' : '' ))
    ; __line = 2859
    ; __append("\n                                                                                              >Unpaid\n                                                                                            </option>\n                                                                                            <option\n                                                                                              value=\"Proof Submitted\"\n                                                                                              ")
    ; __line = 2864
    ; __append(escapeFn( typeof paymentFilter
                                                                                              !=='undefined' &&
                                                                                              paymentFilter==='Proof Submitted'
                                                                                              ? 'selected' : '' ))
    ; __line = 2867
    ; __append("\n                                                                                              >Proof\n                                                                                              Submitted</option>\n                                                                                            <option value=\"Paid\"\n                                                                                              ")
    ; __line = 2871
    ; __append(escapeFn( typeof paymentFilter
                                                                                              !=='undefined' &&
                                                                                              paymentFilter==='Paid'
                                                                                              ? 'selected' : '' ))
    ; __line = 2874
    ; __append("\n                                                                                              >Paid\n                                                                                            </option>\n                                                                                            <option value=\"Rejected\"\n                                                                                              ")
    ; __line = 2878
    ; __append(escapeFn( typeof paymentFilter
                                                                                              !=='undefined' &&
                                                                                              paymentFilter==='Rejected'
                                                                                              ? 'selected' : '' ))
    ; __line = 2881
    ; __append("\n                                                                                              >Rejected</option>\n                                                                                          </select>\n                                                                                          <button type=\"submit\"\n                                                                                            class=\"btn-premium\">\n                                                                                            ")
    ; __line = 2886
    ; __append(escapeFn( typeof lang
                                                                                              !=='undefined' &&
                                                                                              lang==='en' ? 'Search'
                                                                                              : 'بحث' ))
    ; __line = 2889
    ; __append("\n                                                                                          </button>\n                                                                                        </form>\n                                                                                      </div>\n\n                                                                                      ")
    ; __line = 2894
    ;  if (typeof orders
                                                                                        !=='undefined' && orders.length>
                                                                                        0) { 
    ; __line = 2896
    ; __append("\n                                                                                        <div\n                                                                                          class=\"table-responsive-wrapper\">\n                                                                                          <table class=\"admin-table\">\n                                                                                            <thead>\n                                                                                              <tr>\n                                                                                                <th>ID</th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2904
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Customer'
                                                                                                    : 'العميل' ))
    ; __line = 2908
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2911
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Product'
                                                                                                    : 'المنتج' ))
    ; __line = 2915
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2918
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Platform'
                                                                                                    : 'المنصة' ))
    ; __line = 2922
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2925
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en' ? 'Type'
                                                                                                    : 'النوع' ))
    ; __line = 2928
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2931
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Quantity'
                                                                                                    : 'الكمية' ))
    ; __line = 2935
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2938
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Total'
                                                                                                    : 'الإجمالي' ))
    ; __line = 2942
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2945
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Payment'
                                                                                                    : 'الدفع' ))
    ; __line = 2949
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2952
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Status'
                                                                                                    : 'الحالة' ))
    ; __line = 2956
    ; __append("\n                                                                                                </th>\n                                                                                                <th>\n                                                                                                  ")
    ; __line = 2959
    ; __append(escapeFn( typeof lang
                                                                                                    !=='undefined' &&
                                                                                                    lang==='en'
                                                                                                    ? 'Actions'
                                                                                                    : 'إجراءات' ))
    ; __line = 2963
    ; __append("\n                                                                                                </th>\n                                                                                              </tr>\n                                                                                            </thead>\n                                                                                            <tbody>\n                                                                                              ")
    ; __line = 2968
    ;  orders.forEach(order=>
                                                                                                { 
    ; __line = 2969
    ; __append("\n                                                                                                <tr>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2972
    ; __append(escapeFn( order.order_number
                                                                                                      || order.id ))
    ; __line = 2973
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div>\n                                                                                                      ")
    ; __line = 2977
    ; __append(escapeFn( order.user_name
                                                                                                        ))
    ; __line = 2978
    ; __append("\n                                                                                                    </div>\n                                                                                                    <div\n                                                                                                      class=\"email-small\">\n                                                                                                      ")
    ; __line = 2982
    ; __append(escapeFn( order.user_email
                                                                                                        ))
    ; __line = 2983
    ; __append("\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 2987
    ; __append(escapeFn( typeof lang
                                                                                                      !=='undefined' &&
                                                                                                      lang==='en' ?
                                                                                                      (order.name_en ||
                                                                                                      order.name_ar ||
                                                                                                      order.product_name)
                                                                                                      : (order.name_ar
                                                                                                      || order.name_en
                                                                                                      ||
                                                                                                      order.product_name)
                                                                                                      ))
    ; __line = 2997
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 3000
    ; __append(escapeFn( order.platform
                                                                                                      || '—' ))
    ; __line = 3001
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 3004
    ; __append(escapeFn( order.type || '—'
                                                                                                      ))
    ; __line = 3005
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 3008
    ; __append(escapeFn( order.quantity ||
                                                                                                      1 ))
    ; __line = 3009
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    ")
    ; __line = 3012
    ; __append(escapeFn( order.total_jd ||
                                                                                                      order.price_jd ))
    ; __line = 3013
    ; __append("\n                                                                                                      JD\n                                                                                                      ")
    ; __line = 3015
    ;  if
                                                                                                        (order.discount_code)
                                                                                                        { 
    ; __line = 3017
    ; __append(" <small>(\n                                                                                                          ")
    ; __line = 3018
    ; __append(escapeFn( order.discount_code
                                                                                                            ))
    ; __line = 3019
    ; __append("\n                                                                                                            )\n                                                                                                        </small>\n                                                                                                        ")
    ; __line = 3022
    ;  } 
    ; __append("\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <select\n                                                                                                      class=\"admin-select\"\n                                                                                                      data-order-id=\"")
    ; __line = 3027
    ; __append(escapeFn( order.id ))
    ; __append("\"\n                                                                                                      onchange=\"updatePaymentStatus(")
    ; __line = 3028
    ; __append(escapeFn( order.id ))
    ; __append(", this.value)\">\n                                                                                                      <option\n                                                                                                        value=\"Unpaid\"\n                                                                                                        ")
    ; __line = 3031
    ; __append(escapeFn( order.payment_status==='Unpaid'
                                                                                                        ? 'selected'
                                                                                                        : '' ))
    ; __line = 3033
    ; __append(">Unpaid\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Proof Submitted\"\n                                                                                                        ")
    ; __line = 3037
    ; __append(escapeFn( order.payment_status==='Proof Submitted'
                                                                                                        ? 'selected'
                                                                                                        : '' ))
    ; __line = 3039
    ; __append(">Proof\n                                                                                                        Submitted\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Paid\"\n                                                                                                        ")
    ; __line = 3044
    ; __append(escapeFn( order.payment_status==='Paid'
                                                                                                        ? 'selected'
                                                                                                        : '' ))
    ; __line = 3046
    ; __append(">Paid\n                                                                                                      </option>\n                                                                                                      <option\n                                                                                                        value=\"Rejected\"\n                                                                                                        ")
    ; __line = 3050
    ; __append(escapeFn( order.payment_status==='Rejected'
                                                                                                        ? 'selected'
                                                                                                        : '' ))
    ; __line = 3052
    ; __append("\n                                                                                                        >Rejected\n                                                                                                      </option>\n                                                                                                    </select>\n                                                                                                    ")
    ; __line = 3056
    ; __line = 3063
    ; __append("\n                                                                                                      <a href=\"/admin/orders/")
    ; __line = 3064
    ; __append(escapeFn( order.id ))
    ; __append("/proof\"\n                                                                                                        class=\"btn-premium btn-secondary admin-mt-1 admin-inline\">\n                                                                                                        ")
    ; __line = 3066
    ; __append(escapeFn( typeof lang
                                                                                                          !=='undefined'
                                                                                                          && lang==='en'
                                                                                                          ? 'View Proof'
                                                                                                          : 'عرض الإثبات'
                                                                                                          ))
    ; __line = 3071
    ; __append("\n                                                                                                      </a>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"status-update-container\">\n                                                                                                      <select\n                                                                                                        class=\"admin-select\"\n                                                                                                        data-order-id=\"")
    ; __line = 3079
    ; __append(escapeFn( order.id ))
    ; __append("\"\n                                                                                                        onchange=\"showStatusMessageInput(")
    ; __line = 3080
    ; __append(escapeFn( order.id ))
    ; __append(", this.value)\">\n                                                                                                        <option\n                                                                                                          value=\"New\"\n                                                                                                          ")
    ; __line = 3083
    ; __append(escapeFn( order.status==='New'
                                                                                                          ? 'selected'
                                                                                                          : '' ))
    ; __line = 3085
    ; __append(">New\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"2FA Done\"\n                                                                                                          ")
    ; __line = 3089
    ; __append(escapeFn( order.status==='2FA Done'
                                                                                                          ? 'selected'
                                                                                                          : '' ))
    ; __line = 3091
    ; __append(">2FA\n                                                                                                          Done\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Under Processing\"\n                                                                                                          ")
    ; __line = 3096
    ; __append(escapeFn( order.status==='Under Processing'
                                                                                                          ? 'selected'
                                                                                                          : '' ))
    ; __line = 3098
    ; __append(">\n                                                                                                          ")
    ; __line = 3099
    ; __append(escapeFn( typeof lang
                                                                                                            !=='undefined'
                                                                                                            &&
                                                                                                            lang==='en'
                                                                                                            ? 'Under Processing'
                                                                                                            : 'قيد التحضير'
                                                                                                            ))
    ; __line = 3105
    ; __append("\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Delivered\"\n                                                                                                          ")
    ; __line = 3109
    ; __append(escapeFn( order.status==='Delivered'
                                                                                                          ? 'selected'
                                                                                                          : '' ))
    ; __line = 3111
    ; __append("\n                                                                                                          >Delivered\n                                                                                                        </option>\n                                                                                                        <option\n                                                                                                          value=\"Closed\"\n                                                                                                          ")
    ; __line = 3116
    ; __append(escapeFn( order.status==='Closed'
                                                                                                          ? 'selected'
                                                                                                          : '' ))
    ; __line = 3118
    ; __append("\n                                                                                                          >Closed\n                                                                                                        </option>\n                                                                                                      </select>\n                                                                                                      <div\n                                                                                                        id=\"status-message-")
    ; __line = 3123
    ; __append(escapeFn( order.id ))
    ; __append("\"\n                                                                                                        class=\"status-message-input admin-hidden admin-mt-2\">\n                                                                                                        <textarea\n                                                                                                          id=\"status-message-text-")
    ; __line = 3126
    ; __append(escapeFn( order.id ))
    ; __append("\"\n                                                                                                          placeholder=\"")
    ; __line = 3127
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Message to customer (optional)' : 'رسالة للعميل (اختياري)' ))
    ; __append("\"\n                                                                                                          rows=\"2\"\n                                                                                                          class=\"admin-w-full\"></textarea>\n                                                                                                        <div\n                                                                                                          class=\"admin-mt-2 admin-flex admin-gap-2\">\n                                                                                                          <button\n                                                                                                            onclick=\"updateOrderStatus(")
    ; __line = 3133
    ; __append(escapeFn( order.id ))
    ; __append(")\"\n                                                                                                            class=\"btn-premium btn-save\"\n                                                                                                            style=\"padding: 6px 12px; font-size: 0.85rem;\">\n                                                                                                            ")
    ; __line = 3136
    ; __append(escapeFn( typeof
                                                                                                              lang
                                                                                                              !=='undefined'
                                                                                                              &&
                                                                                                              lang==='en'
                                                                                                              ? 'Save'
                                                                                                              : 'حفظ' ))
    ; __line = 3142
    ; __append("\n                                                                                                          </button>\n                                                                                                          <button\n                                                                                                            onclick=\"hideStatusMessageInput(")
    ; __line = 3145
    ; __append(escapeFn( order.id ))
    ; __append(")\"\n                                                                                                            class=\"btn-premium btn-secondary\"\n                                                                                                            style=\"padding: 6px 12px; font-size: 0.85rem;\">\n                                                                                                            ")
    ; __line = 3148
    ; __append(escapeFn( typeof
                                                                                                              lang
                                                                                                              !=='undefined'
                                                                                                              &&
                                                                                                              lang==='en'
                                                                                                              ? 'Cancel'
                                                                                                              : 'إلغاء'
                                                                                                              ))
    ; __line = 3155
    ; __append("\n                                                                                                          </button>\n                                                                                                        </div>\n                                                                                                      </div>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                  <td>\n                                                                                                    <div\n                                                                                                      class=\"admin-flex admin-gap-2\"\n                                                                                                      style=\"flex-direction: column;\">\n                                                                                                      <span\n                                                                                                        class=\"badge badge-")
    ; __line = 3166
    ; __append(escapeFn( (order.status==='Under Processing' ? 'processing' : (order.status==='New' ? 'new' : (order.status==='Delivered' ? 'delivered' : (order.status==='Rejected' ? 'rejected' : (order.status==='2FA Done' ? '2fa' : 'secondary'))))) ))
    ; __append("\">\n                                                                                                        ")
    ; __line = 3167
    ;  if
                                                                                                          (order.status==='Under Processing'
                                                                                                          ) { 
    ; __line = 3169
    ; __append("\n                                                                                                          ")
    ; __line = 3170
    ; __append(escapeFn( typeof lang
                                                                                                            !=='undefined'
                                                                                                            &&
                                                                                                            lang==='en'
                                                                                                            ? 'Under Processing'
                                                                                                            : 'قيد التحضير'
                                                                                                            ))
    ; __line = 3176
    ; __append("\n                                                                                                            ")
    ; __line = 3177
    ;  } else {
                                                                                                              
    ; __line = 3178
    ; __append("\n                                                                                                              ")
    ; __line = 3179
    ; __append(escapeFn( order.status
                                                                                                                ))
    ; __line = 3180
    ; __append("\n                                                                                                                ")
    ; __line = 3181
    ;  } 
    ; __append("\n                                                                                                      </span>\n                                                                                                      <div\n                                                                                                        class=\"admin-btn-group\">\n                                                                                                        <button\n                                                                                                          onclick=\"showAccountDetailsModal(")
    ; __line = 3186
    ; __append(escapeFn( order.id ))
    ; __append(", '")
    ; __append(escapeFn( order.product_name ))
    ; __append("', '")
    ; __append(escapeFn( order.order_number || order.id ))
    ; __append("')\"\n                                                                                                          class=\"btn-premium btn-wallet\">\n                                                                                                          ")
    ; __line = 3188
    ; __append(escapeFn( typeof lang
                                                                                                            !=='undefined'
                                                                                                            &&
                                                                                                            lang==='en'
                                                                                                            ? 'Send Details'
                                                                                                            : 'إرسال التفاصيل'
                                                                                                            ))
    ; __line = 3194
    ; __append("\n                                                                                                        </button>\n                                                                                                        <button\n                                                                                                          onclick=\"deliverOrder(")
    ; __line = 3197
    ; __append(escapeFn( order.id ))
    ; __append(")\"\n                                                                                                          class=\"btn-premium btn-activate\">\n                                                                                                          ")
    ; __line = 3199
    ; __append(escapeFn( typeof lang
                                                                                                            !=='undefined'
                                                                                                            &&
                                                                                                            lang==='en'
                                                                                                            ? 'Deliver'
                                                                                                            : 'تسليم' ))
    ; __line = 3204
    ; __append("\n                                                                                                        </button>\n                                                                                                        <button\n                                                                                                          onclick=\"deleteOrder(")
    ; __line = 3207
    ; __append(escapeFn( order.id ))
    ; __append(")\"\n                                                                                                          class=\"btn-premium btn-delete\">\n                                                                                                          ")
    ; __line = 3209
    ; __append(escapeFn( typeof lang
                                                                                                            !=='undefined'
                                                                                                            &&
                                                                                                            lang==='en'
                                                                                                            ? 'Delete'
                                                                                                            : 'حذف' ))
    ; __line = 3214
    ; __append("\n                                                                                                        </button>\n                                                                                                      </div>\n                                                                                                    </div>\n                                                                                                  </td>\n                                                                                                </tr>\n                                                                                                ")
    ; __line = 3220
    ;  }); 
    ; __append("\n                                                                                            </tbody>\n                                                                                          </table>\n                                                                                        </div>\n                                                                                        ")
    ; __line = 3224
    ;  } else { 
    ; __append("\n                                                                                          <div class=\"no-orders\">\n                                                                                            <p>\n                                                                                              ")
    ; __line = 3227
    ; __append(escapeFn( typeof lang
                                                                                                !=='undefined' &&
                                                                                                lang==='en'
                                                                                                ? 'No orders'
                                                                                                : 'لا توجد طلبات' ))
    ; __line = 3231
    ; __append("\n                                                                                            </p>\n                                                                                          </div>\n                                                                                          ")
    ; __line = 3234
    ;  } 
    ; __append("\n                                                                                            ")
    ; __line = 3235
    ;  } 
    ; __append("\n    </div>\n  </div>\n</section>\n\n<!-- Account Details Modal -->\n<div id=\"accountDetailsModal\" class=\"admin-modal\">\n  <div class=\"admin-modal-content\">\n    <div class=\"admin-modal-header\">\n      <h2>\n        ")
    ; __line = 3245
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Send Account Details' : 'إرسال تفاصيل الحساب' ))
    ; __append("\n      </h2>\n      <button onclick=\"closeAccountDetailsModal()\" class=\"admin-modal-close\">&times;</button>\n    </div>\n    <form id=\"accountDetailsForm\" onsubmit=\"sendAccountDetails(event)\">\n      <input type=\"hidden\" id=\"modal-order-id\" name=\"orderId\">\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          ")
    ; __line = 3253
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Order Number' : 'رقم الطلب' ))
    ; __append("\n        </label>\n        <input type=\"text\" id=\"modal-order-number\" readonly class=\"admin-readonly\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          ")
    ; __line = 3259
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Product' : 'المنتج' ))
    ; __append("\n        </label>\n        <input type=\"text\" id=\"modal-product-name\" readonly class=\"admin-readonly\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          ")
    ; __line = 3265
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Account Email' : 'بريد الحساب' ))
    ; __append(" *\n        </label>\n        <input type=\"email\" id=\"account-email\" name=\"email\" required placeholder=\"example@mail.com\" class=\"admin-input\">\n      </div>\n      <div class=\"form-group admin-mb-3\">\n        <label>\n          ")
    ; __line = 3271
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Account Password' : 'كلمة مرور الحساب' ))
    ; __append(" *\n        </label>\n        <input type=\"text\" id=\"account-password\" name=\"password\" required class=\"admin-input\"\n          style=\"font-family: monospace;\">\n      </div>\n      <div class=\"form-group admin-mb-4\">\n        <label>\n          ")
    ; __line = 3278
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Additional Notes (Instructions, 2FA codes, etc.)'
            : 'ملاحظات إضافية (تعليمات، أكواد التحقق بخطوتين، إلخ)' ))
    ; __line = 3279
    ; __append("\n        </label>\n        <textarea id=\"account-notes\" name=\"notes\" rows=\"4\" class=\"admin-textarea\"\n          placeholder=\"")
    ; __line = 3282
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter any additional instructions, 2FA codes, or notes...' : 'أدخل أي تعليمات إضافية، أكواد التحقق بخطوتين، أو ملاحظات...' ))
    ; __append("\"></textarea>\n      </div>\n\n      <!-- Security Notice Block -->\n      <div class=\"admin-security-notice\">\n        <h3>\n          ")
    ; __line = 3288
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Security Notice' : 'تنبيه الأمان' ))
    ; __append("\n        </h3>\n        <div class=\"admin-mb-3\">\n          <label class=\"checkbox-label admin-flex admin-items-center admin-gap-2\">\n            <input type=\"checkbox\" id=\"security-notice-enabled\" name=\"security_notice_enabled\" checked>\n            <span>\n              ")
    ; __line = 3294
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Enable Security Notice in Email'
                : 'تفعيل تنبيه الأمان في البريد' ))
    ; __line = 3295
    ; __append("\n            </span>\n          </label>\n          <small class=\"admin-text-secondary\">\n            ")
    ; __line = 3299
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
              ? 'If unchecked, the security notice will not appear in the email.'
              : 'إذا تم إلغاء التحديد، لن يظهر تنبيه الأمان في البريد.' ))
    ; __line = 3301
    ; __append("\n          </small>\n        </div>\n        <div>\n          <label>\n            ")
    ; __line = 3306
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Custom Security Notice (Optional)'
              : 'تنبيه أمني مخصص (اختياري)' ))
    ; __line = 3307
    ; __append("\n          </label>\n          <textarea id=\"security-notice-custom\" name=\"security_notice_custom\" rows=\"3\" class=\"admin-textarea\"\n            placeholder=\"")
    ; __line = 3310
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Leave blank to use default notice, or enter custom text...' : 'اتركه فارغاً لاستخدام التنبيه الافتراضي، أو أدخل نصاً مخصصاً...' ))
    ; __append("\"></textarea>\n          <small class=\"admin-text-secondary\">\n            ")
    ; __line = 3312
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en'
              ? 'If blank, the default security notice will be used. If filled, this custom text will replace the default.'
              : 'إذا كان فارغاً، سيتم استخدام التنبيه الافتراضي. إذا تم ملؤه، سيحل هذا النص المخصص محل الافتراضي.' ))
    ; __line = 3314
    ; __append("\n          </small>\n        </div>\n      </div>\n\n      <div class=\"admin-modal-footer\">\n        <button type=\"button\" onclick=\"closeAccountDetailsModal()\" class=\"btn-premium btn-secondary\">\n          ")
    ; __line = 3321
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Cancel' : 'إلغاء' ))
    ; __append("\n        </button>\n        <button type=\"submit\" class=\"btn-premium btn-save\">\n          ")
    ; __line = 3324
    ; __append(escapeFn( typeof lang !=='undefined' && lang==='en' ? 'Send Email' : 'إرسال البريد' ))
    ; __append("\n        </button>\n      </div>\n    </form>\n  </div>\n</div>\n\n<style>\n  .modal {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 10000;\n  }\n\n  .modal-content {\n    position: relative;\n    max-height: 90vh;\n    overflow-y: auto;\n  }\n</style>\n\n<script>\n  function showAccountDetailsModal(orderId, productName, orderNumber) {\n    document.getElementById('modal-order-id').value = orderId;\n    document.getElementById('modal-order-number').value = orderNumber;\n    document.getElementById('modal-product-name').value = productName;\n    document.getElementById('account-email').value = '';\n    document.getElementById('account-password').value = '';\n    document.getElementById('account-notes').value = '';\n    // Reset security notice fields to defaults\n    document.getElementById('security-notice-enabled').checked = true;\n    document.getElementById('security-notice-custom').value = '';\n    document.getElementById('accountDetailsModal').style.display = 'flex';\n  }\n\n  function closeAccountDetailsModal() {\n    document.getElementById('accountDetailsModal').style.display = 'none';\n  }\n\n  function sendAccountDetails(event) {\n    event.preventDefault();\n    const orderId = document.getElementById('modal-order-id').value;\n    const email = document.getElementById('account-email').value;\n    const password = document.getElementById('account-password').value;\n    const notes = document.getElementById('account-notes').value;\n    const securityNoticeEnabled = document.getElementById('security-notice-enabled').checked;\n    const securityNoticeCustom = document.getElementById('security-notice-custom').value.trim();\n\n    if (!email || !password) {\n      alert('")
    ; __line = 3380
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Please fill in email and password' : 'يرجى ملء البريد الإلكتروني وكلمة المرور' ))
    ; __append("');\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/send-account-details`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({\n        email,\n        password,\n        notes: notes || '',\n        security_notice_enabled: securityNoticeEnabled ? 1 : 0,\n        security_notice_custom: securityNoticeCustom || null\n      })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          const isEn = '")
    ; __line = 3400
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'true' : 'false' ))
    ; __append("' === 'true';\n          const message = data.emailSent\n            ? (isEn ? 'Account details sent successfully!' : 'تم إرسال تفاصيل الحساب بنجاح!')\n            : (isEn ? 'Account details saved but email failed to send' : 'تم حفظ التفاصيل ولكن فشل إرسال البريد');\n          alert(message);\n          closeAccountDetailsModal();\n        } else {\n          alert('")
    ; __line = 3407
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to send account details' : 'فشل إرسال تفاصيل الحساب' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3412
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  // Close modal when clicking outside\n  window.onclick = function (event) {\n    const modal = document.getElementById('accountDetailsModal');\n    if (event.target === modal) {\n      closeAccountDetailsModal();\n    }\n  }\n</script>\n\n<script>\n  function showStatusMessageInput(orderId, newStatus) {\n    const currentStatus = document.querySelector(`select[data-order-id=\"${orderId}\"]`).value;\n    if (currentStatus === newStatus) {\n      return; // Status didn't change\n    }\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    if (messageDiv) {\n      messageDiv.style.display = 'block';\n      // Store the new status in a data attribute\n      messageDiv.setAttribute('data-new-status', newStatus);\n    }\n  }\n\n  function hideStatusMessageInput(orderId) {\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    if (messageDiv) {\n      messageDiv.style.display = 'none';\n      // Reset select to current status\n      const select = document.querySelector(`select[data-order-id=\"${orderId}\"]`);\n      const currentStatus = select.getAttribute('data-current-status') || select.value;\n      select.value = currentStatus;\n    }\n  }\n\n  function updateOrderStatus(orderId) {\n    const messageDiv = document.getElementById(`status-message-${orderId}`);\n    const newStatus = messageDiv ? messageDiv.getAttribute('data-new-status') : null;\n    const statusMessage = messageDiv ? document.getElementById(`status-message-text-${orderId}`).value.trim() : null;\n\n    if (!newStatus) {\n      alert('")
    ; __line = 3456
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Please select a status' : 'يرجى اختيار حالة' ))
    ; __append("');\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status: newStatus, status_message: statusMessage || null })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3472
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3477
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function updatePaymentStatus(orderId, payment_status) {\n    fetch(`/admin/orders/${orderId}/payment-status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ payment_status })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3494
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update payment status' : 'فشل تحديث حالة الدفع' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3499
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deliverOrder(orderId) {\n    if (!confirm('")
    ; __line = 3504
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Mark this order as Delivered and send email to customer ? ' : 'هل تريد تسليم هذا الطلب وإرسال بريد إلكتروني للعميل؟' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/deliver`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          const isEn = '")
    ; __line = 3517
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'true' : 'false' ))
    ; __append("' === 'true';\n          const message = data.emailSent\n            ? (isEn ? 'Order delivered and email sent!' : 'تم التسليم وإرسال البريد!')\n            : (isEn ? 'Order delivered (email failed)' : 'تم التسليم (فشل إرسال البريد)');\n          alert(message);\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3524
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to deliver order' : 'فشل تسليم الطلب' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3529
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deleteOrder(orderId) {\n    if (!confirm('")
    ; __line = 3534
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this order ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/orders/${orderId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3547
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Order deleted successfully' : 'تم حذف الطلب بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3550
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete order' : 'فشل حذف الطلب' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3555
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deleteProduct(productId) {\n    if (confirm('")
    ; __line = 3560
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this product ? ' : 'هل أنت متأكد من حذف هذا المنتج؟' ))
    ; __append("')) {\n      fetch(`/admin/products/${productId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('")
    ; __line = 3572
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete product' : 'فشل حذف المنتج' ))
    ; __append("');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('")
    ; __line = 3577
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        });\n    }\n  }\n\n  function deleteDiscount(discountId) {\n    if (confirm('")
    ; __line = 3583
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this discount ? ' : 'هل أنت متأكد من حذف هذا الخصم؟' ))
    ; __append("')) {\n      fetch(`/admin/discounts/${discountId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('")
    ; __line = 3595
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete discount' : 'فشل حذف الخصم' ))
    ; __append("');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('")
    ; __line = 3600
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        });\n    }\n  }\n\n  // updateTicketReply function removed - using form submission instead\n\n  function updateTicketStatus(ticketId, status) {\n    fetch(`/admin/tickets/${ticketId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3620
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3625
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function updateEmailRequestStatus(requestId, form) {\n    const formData = new FormData(form);\n    const status = formData.get('status');\n    const admin_notes = formData.get('admin_notes');\n\n    fetch(`/admin/email-requests/${requestId}/status`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      },\n      body: JSON.stringify({ status, admin_notes })\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3644
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Status updated successfully' : 'تم تحديث الحالة بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3647
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3652
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function toggleAdminStatus(adminId) {\n    fetch(`/admin/admin-users/${adminId}/toggle`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3668
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update status' : 'فشل تحديث الحالة' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3673
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function banUser(userId) {\n    if (!confirm('")
    ; __line = 3678
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to ban this user ? ' : 'هل أنت متأكد من حظر هذا المستخدم؟' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/ban`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3691
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'User banned successfully' : 'تم حظر المستخدم بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3694
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to ban user' : 'فشل حظر المستخدم' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3699
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function unbanUser(userId) {\n    if (!confirm('")
    ; __line = 3704
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to unban this user ? ' : 'هل أنت متأكد من إلغاء حظر هذا المستخدم؟' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/unban`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3717
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'User unbanned successfully' : 'تم إلغاء حظر المستخدم بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3720
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to unban user' : 'فشل إلغاء حظر المستخدم' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3725
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deleteUser(userId, userName) {\n    if (!confirm('")
    ; __line = 3730
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this user ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا المستخدم؟ لا يمكن التراجع عن هذا الإجراء.' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3743
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'User deleted successfully' : 'تم حذف المستخدم بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert('")
    ; __line = 3746
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete user' : 'فشل حذف المستخدم' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3751
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function resetUserPassword(userId, userEmail) {\n    if (!confirm('")
    ; __line = 3756
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Reset password for ' : 'إعادة تعيين كلمة المرور لـ ' ))
    ; __append("' + userEmail + '?')) {\n      return;\n    }\n\n    fetch(`/admin/users/${userId}/reset-password`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3769
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Password reset! New password: ' : 'تم إعادة تعيين كلمة المرور! كلمة المرور الجديدة: ' ))
    ; __append("' + data.tempPassword);\n        } else {\n          alert('")
    ; __line = 3771
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to reset password' : 'فشل إعادة تعيين كلمة المرور' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3776
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deleteAdmin(adminId, adminUsername) {\n    if (!confirm('")
    ; __line = 3781
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this admin ? This action cannot be undone.' : 'هل أنت متأكد من حذف هذا المدير؟ لا يمكن التراجع عن هذا الإجراء.' ))
    ; __append("')) {\n      return;\n    }\n\n    fetch(`/admin/admins/${adminId}/delete`, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n      }\n    })\n      .then(response => response.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3794
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Admin deleted successfully' : 'تم حذف المدير بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert(data.error || '")
    ; __line = 3797
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete admin' : 'فشل حذف المدير' ))
    ; __append("');\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        alert('")
    ; __line = 3802
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function deleteFAQ(faqId) {\n    if (confirm('")
    ; __line = 3807
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Delete this FAQ ? ' : 'حذف هذا السؤال؟' ))
    ; __append("')) {\n      fetch(`/admin/faqs/${faqId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('")
    ; __line = 3819
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete FAQ' : 'فشل حذف السؤال' ))
    ; __append("');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('")
    ; __line = 3824
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        });\n    }\n  }\n\n  function changeAdminUsername(adminId, currentUsername) {\n    const newUsername = prompt('")
    ; __line = 3830
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter new username: ' : 'أدخل اسم المستخدم الجديد: ' ))
    ; __append("', currentUsername);\n    if (!newUsername || newUsername.trim() === '') {\n      return;\n    }\n\n    if (newUsername.trim() === currentUsername) {\n      alert('")
    ; __line = 3836
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Username is the same' : 'اسم المستخدم هو نفسه' ))
    ; __append("');\n      return;\n    }\n\n    fetch(`/admin/admin-users/${adminId}/change-username`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ username: newUsername.trim() })\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3848
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Username changed successfully' : 'تم تغيير اسم المستخدم بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          alert(data.message || '")
    ; __line = 3851
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to change username' : 'فشل تغيير اسم المستخدم' ))
    ; __append("');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        alert('")
    ; __line = 3856
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function changeAdminPassword(adminId) {\n    const isSelf = ")
    ; __line = 3861
    ; __append(escapeFn( typeof adminId !== 'undefined' ? adminId : 'null' ))
    ; __append(" === adminId;\n    const currentPassword = prompt('")
    ; __line = 3862
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter current password: ' : 'أدخل كلمة المرور الحالية: ' ))
    ; __append("');\n    if (!currentPassword) {\n      return;\n    }\n\n    const newPassword = prompt('")
    ; __line = 3867
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Enter new password(min 8 characters): ' : 'أدخل كلمة المرور الجديدة(8 أحرف على الأقل): ' ))
    ; __append("');\n    if (!newPassword || newPassword.length < 8) {\n      alert('")
    ; __line = 3869
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Password must be at least 8 characters' : 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' ))
    ; __append("');\n      return;\n    }\n\n    const confirmPassword = prompt('")
    ; __line = 3873
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Confirm new password: ' : 'تأكيد كلمة المرور الجديدة: ' ))
    ; __append("');\n    if (newPassword !== confirmPassword) {\n      alert('")
    ; __line = 3875
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Passwords do not match' : 'كلمات المرور غير متطابقة' ))
    ; __append("');\n      return;\n    }\n\n    fetch(`/admin/admin-users/${adminId}/change-password`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({\n        currentPassword: currentPassword,\n        newPassword: newPassword\n      })\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          alert('")
    ; __line = 3890
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Password changed successfully' : 'تم تغيير كلمة المرور بنجاح' ))
    ; __append("');\n          if (isSelf) {\n            // If changing own password, redirect to login\n            setTimeout(() => {\n              window.location.href = '/admin/logout';\n            }, 1500);\n          } else {\n            location.reload();\n          }\n        } else {\n          alert(data.message || '")
    ; __line = 3900
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to change password' : 'فشل تغيير كلمة المرور' ))
    ; __append("');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        alert('")
    ; __line = 3905
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  }\n\n  function resetAdminPassword(adminId) {\n    if (confirm('")
    ; __line = 3910
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Generate a new temporary password for this admin ? ' : 'إنشاء كلمة مرور مؤقتة جديدة لهذا المدير؟' ))
    ; __append("')) {\n      fetch(`/admin/admin-users/${adminId}/reset-password`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            // Show password in a modal with copy button\n            const modal = document.createElement('div');\n            modal.className = 'password-modal';\n            modal.innerHTML = `\n          <div class=\"password-modal-content\">\n            <h3>")
    ; __line = 3925
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'New Password Generated' : 'تم إنشاء كلمة مرور جديدة' ))
    ; __append("</h3>\n            <p>")
    ; __line = 3926
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Copy this password now. It will not be shown again:' : 'انسخ كلمة المرور الآن. لن تظهر مرة أخرى:' ))
    ; __append("</p>\n            <div class=\"password-display\">\n              <input type=\"text\" id=\"tempPassword\" value=\"${data.tempPassword}\" readonly>\n              <button onclick=\"copyPassword()\" class=\"btn-copy\">")
    ; __line = 3929
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Copy' : 'نسخ' ))
    ; __append("</button>\n            </div>\n            <button onclick=\"this.closest('.password-modal').remove()\" class=\"btn-close\">")
    ; __line = 3931
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Close' : 'إغلاق' ))
    ; __append("</button>\n          </div>\n        `;\n            document.body.appendChild(modal);\n\n            // Auto-copy to clipboard\n            setTimeout(() => {\n              const input = document.getElementById('tempPassword');\n              input.select();\n              document.execCommand('copy');\n            }, 100);\n          } else {\n            alert('")
    ; __line = 3943
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to reset password' : 'فشل إعادة تعيين كلمة المرور' ))
    ; __append("');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('")
    ; __line = 3948
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        });\n    }\n  }\n\n  function deleteSlide(slideId) {\n    if (confirm('")
    ; __line = 3954
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this slide ? ' : 'هل أنت متأكد من حذف هذه الشريحة؟' ))
    ; __append("')) {\n      const form = document.createElement('form');\n      form.method = 'POST';\n      form.action = `/admin/slideshow/${slideId}/delete`;\n      document.body.appendChild(form);\n      form.submit();\n    }\n  }\n\n  function deletePolicy(policyId) {\n    if (confirm('")
    ; __line = 3964
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this policy ? ' : 'هل أنت متأكد من حذف هذه السياسة؟' ))
    ; __append("')) {\n      fetch(`/admin/policies/${policyId}/delete`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        }\n      })\n        .then(response => response.json())\n        .then(data => {\n          if (data.success) {\n            location.reload();\n          } else {\n            alert('")
    ; __line = 3976
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete policy' : 'فشل حذف السياسة' ))
    ; __append("');\n          }\n        })\n        .catch(error => {\n          console.error('Error:', error);\n          alert('")
    ; __line = 3981
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        });\n    }\n  }\n\n  function deletePaymentMethod(methodId) {\n    if (confirm('")
    ; __line = 3987
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this payment method ? ' : 'هل أنت متأكد من حذف طريقة الدفع هذه؟' ))
    ; __append("')) {\n      const form = document.createElement('form');\n      form.method = 'POST';\n      form.action = `/admin/payment-methods/${methodId}/delete`;\n      document.body.appendChild(form);\n      form.submit();\n    }\n  }\n\n  function copyPassword() {\n    const input = document.getElementById('tempPassword');\n    input.select();\n    document.execCommand('copy');\n    const btn = event.target;\n    const originalText = btn.textContent;\n    btn.textContent = '")
    ; __line = 4002
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Copied!' : 'تم النسخ!' ))
    ; __append("';\n    setTimeout(() => {\n      btn.textContent = originalText;\n    }, 2000);\n  }\n\n")
    ; __line = 4008
    ;  if (typeof view !== 'undefined' && view === 'promo-codes') { 
    ; __append("\n    function togglePromoFields() {\n      const type = document.getElementById('promo_type').value;\n      const walletRow = document.getElementById('wallet-amount-row');\n      const productRow = document.getElementById('product-row');\n      const amountInput = document.getElementById('promo_amount');\n      const productSelect = document.getElementById('promo_product');\n\n      if (type === 'WALLET_CREDIT') {\n        walletRow.style.display = 'flex';\n        productRow.style.display = 'none';\n        amountInput.required = true;\n        productSelect.required = false;\n      } else if (type === 'FREE_PRODUCT') {\n        walletRow.style.display = 'none';\n        productRow.style.display = 'flex';\n        amountInput.required = false;\n        productSelect.required = true;\n      }\n    }\n\n    document.getElementById('promo-create-form')?.addEventListener('submit', function (e) {\n      e.preventDefault();\n\n      const code = document.getElementById('promo_code').value.trim();\n      const type = document.getElementById('promo_type').value;\n      const amountJD = document.getElementById('promo_amount').value;\n      const productId = document.getElementById('promo_product').value;\n      const maxUses = document.getElementById('promo_max_uses').value;\n      const expiresAt = document.getElementById('promo_expires').value;\n      const isActive = document.getElementById('promo_active').checked;\n\n      // Validation\n      if (!code) {\n        alert('")
    ; __line = 4042
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Code is required' : 'الكود مطلوب' ))
    ; __append("');\n        return;\n      }\n\n      if (type === 'WALLET_CREDIT' && (!amountJD || parseFloat(amountJD) <= 0)) {\n        alert('")
    ; __line = 4047
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Amount is required' : 'المبلغ مطلوب' ))
    ; __append("');\n        return;\n      }\n\n      if (type === 'FREE_PRODUCT' && (!productId || !parseInt(productId))) {\n        alert('")
    ; __line = 4052
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Product is required' : 'المنتج مطلوب' ))
    ; __append("');\n        return;\n      }\n\n      const data = {\n        code: code.toUpperCase(),\n        type: type,\n        amountJD: type === 'WALLET_CREDIT' ? parseFloat(amountJD) : null,\n        productId: type === 'FREE_PRODUCT' ? parseInt(productId) : null,\n        maxUses: maxUses ? parseInt(maxUses) : 0,\n        expiresAt: expiresAt || null,\n        isActive: isActive\n      };\n\n      const submitBtn = this.querySelector('button[type=\"submit\"]');\n      const originalText = submitBtn.innerHTML;\n      submitBtn.disabled = true;\n      submitBtn.innerHTML = '")
    ; __line = 4069
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Creating...' : 'جاري الإنشاء...' ))
    ; __append("';\n\n    fetch('/admin/promo-codes/create', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(data)\n    })\n      .then(res => res.json())\n      .then(response => {\n        if (response.success) {\n          alert('")
    ; __line = 4079
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Promo code created successfully' : 'تم إنشاء كود الخصم بنجاح' ))
    ; __append("');\n          location.reload();\n        } else {\n          submitBtn.disabled = false;\n          submitBtn.innerHTML = originalText;\n          alert(response.message || '")
    ; __line = 4084
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to create promo code' : 'فشل إنشاء كود الخصم' ))
    ; __append("');\n        }\n      })\n      .catch(err => {\n        console.error('Error:', err);\n        submitBtn.disabled = false;\n        submitBtn.innerHTML = originalText;\n        alert('")
    ; __line = 4091
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n      });\n  });\n\n  function togglePromo(promoId, newStatus) {\n    fetch(`/admin/promo-codes/toggle/${promoId}`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' }\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 4105
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update promo code' : 'فشل تحديث كود الخصم' ))
    ; __append("');\n        }\n      });\n  }\n\n  function deletePromo(promoId) {\n    if (!confirm('")
    ; __line = 4111
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Are you sure you want to delete this promo code ? ' : 'هل أنت متأكد من حذف كود الخصم هذا؟' ))
    ; __append("')) {\n      return;\n    }\n    fetch(`/admin/promo-codes/delete/${promoId}`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' }\n    })\n      .then(res => res.json())\n      .then(data => {\n        if (data.success) {\n          location.reload();\n        } else {\n          alert('")
    ; __line = 4123
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to delete promo code' : 'فشل حذف كود الخصم' ))
    ; __append("');\n        }\n      });\n  }\n")
    ; __line = 4127
    ;  } 
    ; __append("\n\n    function showWalletModal(userId, userName, currentBalance) {\n      const modal = document.createElement('div');\n      modal.className = 'wallet-modal';\n      modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 10000; display: flex; align-items: center; justify-content: center;';\n      modal.innerHTML = `\n    <div style=\"background: var(--black-deep); border: 1px solid var(--accent); border-radius: 12px; padding: 2rem; max-width: 500px; width: 90%; max-height: 90vh; overflow-y: auto;\">\n      <h2 style=\"margin-top: 0; color: var(--accent);\">")
    ; __line = 4135
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Manage Wallet Balance' : 'إدارة رصيد المحفظة' ))
    ; __append("</h2>\n      <p style=\"color: var(--text-secondary); margin-bottom: 1.5rem;\">\n        <strong>")
    ; __line = 4137
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'User:' : 'المستخدم:' ))
    ; __append("</strong> ${userName}<br>\n        <strong>")
    ; __line = 4138
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Current Balance:' : 'الرصيد الحالي:' ))
    ; __append("</strong> <span style=\"color: #22c55e; font-weight: bold;\">${currentBalance} JD</span>\n      </p>\n      <form id=\"walletForm\" onsubmit=\"handleWalletAction(event, ${userId}); return false;\">\n        <div style=\"margin-bottom: 1rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            ")
    ; __line = 4143
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Action' : 'الإجراء' ))
    ; __append("\n          </label>\n          <select id=\"walletAction\" name=\"action\" required style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary);\">\n            <option value=\"add\">")
    ; __line = 4146
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Add Balance' : 'إضافة رصيد' ))
    ; __append("</option>\n            <option value=\"deduct\">")
    ; __line = 4147
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Deduct Balance' : 'خصم رصيد' ))
    ; __append("</option>\n          </select>\n        </div>\n        <div style=\"margin-bottom: 1rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            ")
    ; __line = 4152
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Amount (JD)' : 'المبلغ (JD)' ))
    ; __append("\n          </label>\n          <input type=\"number\" id=\"walletAmount\" name=\"amount\" step=\"0.01\" min=\"0.01\" required style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary);\">\n        </div>\n        <div style=\"margin-bottom: 1.5rem;\">\n          <label style=\"display: block; margin-bottom: 0.5rem; color: var(--text-primary);\">\n            ")
    ; __line = 4158
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Note (Optional)' : 'ملاحظة (اختياري)' ))
    ; __append("\n          </label>\n          <textarea id=\"walletNote\" name=\"note\" rows=\"3\" style=\"width: 100%; padding: 0.75rem; background: rgba(26, 37, 41, 0.8); border: 1px solid var(--accent); border-radius: 6px; color: var(--text-primary); resize: vertical;\"></textarea>\n        </div>\n        <div style=\"display: flex; gap: 1rem;\">\n          <button type=\"submit\" style=\"flex: 1; padding: 0.75rem; background: var(--accent); color: var(--black-deep); border: none; border-radius: 6px; cursor: pointer; font-weight: bold;\">\n            ")
    ; __line = 4164
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Submit' : 'إرسال' ))
    ; __append("\n          </button>\n          <button type=\"button\" onclick=\"this.closest('.wallet-modal').remove()\" style=\"flex: 1; padding: 0.75rem; background: transparent; color: var(--text-primary); border: 1px solid var(--accent); border-radius: 6px; cursor: pointer;\">\n            ")
    ; __line = 4167
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Cancel' : 'إلغاء' ))
    ; __append("\n          </button>\n        </div>\n      </form>\n    </div>\n  `;\n      document.body.appendChild(modal);\n\n      // Close on outside click\n      modal.addEventListener('click', (e) => {\n        if (e.target === modal) {\n          modal.remove();\n        }\n      });\n    }\n\n  function handleWalletAction(event, userId) {\n    event.preventDefault();\n    const form = event.target;\n    const action = document.getElementById('walletAction').value;\n    const amount = parseFloat(document.getElementById('walletAmount').value);\n    const note = document.getElementById('walletNote').value;\n\n    if (amount <= 0) {\n      alert('")
    ; __line = 4191
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Amount must be greater than 0' : 'يجب أن يكون المبلغ أكبر من 0' ))
    ; __append("');\n      return;\n    }\n\n    const endpoint = action === 'add'\n      ? `/admin/users/${userId}/wallet/add`\n      : `/admin/users/${userId}/wallet/deduct`;\n\n    fetch(endpoint, {\n      method: 'POST',\n      headers: {\n        'Content-Type': 'application/json',\n        'Accept': 'application/json',\n      },\n      credentials: 'same-origin',\n      body: JSON.stringify({\n        amount: amount,\n        note: note || ''\n      })\n    })\n      .then(response => {\n        if (!response.ok) {\n          // Try to parse as JSON, fallback to text\n          return response.text().then(text => {\n            let error;\n            try {\n              error = JSON.parse(text);\n            } catch (e) {\n              error = { error: text || 'Request failed' };\n            }\n            throw new Error(error.error || 'Request failed');\n          });\n        }\n        return response.json();\n      })\n      .then(data => {\n        if (data.success) {\n          if (typeof showToast === 'function') {\n            showToast('")
    ; __line = 4229
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Wallet balance updated successfully' : 'تم تحديث رصيد المحفظة بنجاح' ))
    ; __append("', 'success');\n          } else {\n            alert('")
    ; __line = 4231
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Wallet balance updated successfully' : 'تم تحديث رصيد المحفظة بنجاح' ))
    ; __append("');\n          }\n          document.querySelector('.wallet-modal').remove();\n          setTimeout(() => location.reload(), 1000);\n        } else {\n          if (typeof showToast === 'function') {\n            showToast(data.error || '")
    ; __line = 4237
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update wallet balance' : 'فشل تحديث رصيد المحفظة' ))
    ; __append("', 'error');\n          } else {\n            alert(data.error || '")
    ; __line = 4239
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'Failed to update wallet balance' : 'فشل تحديث رصيد المحفظة' ))
    ; __append("');\n          }\n        }\n      })\n      .catch(error => {\n        console.error('Error:', error);\n        if (typeof showToast === 'function') {\n          showToast(error.message || '")
    ; __line = 4246
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("', 'error');\n        } else {\n          alert(error.message || '")
    ; __line = 4248
    ; __append(escapeFn( typeof lang !== 'undefined' && lang === 'en' ? 'An error occurred' : 'حدث خطأ' ))
    ; __append("');\n        }\n      });\n  }\n</script>")
    ; __line = 4252
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

