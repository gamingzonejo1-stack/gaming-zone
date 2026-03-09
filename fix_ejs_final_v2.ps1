
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllLines($p)
$c[1853] = '                                                                         onclick="changeAdminUsername(<%= admin.id %>, ' + [char]39 + '<%= (admin.username || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ')" class="btn-premium btn-secondary">'
[System.IO.File]::WriteAllLines($p, $c, [System.Text.Encoding]::UTF8)
