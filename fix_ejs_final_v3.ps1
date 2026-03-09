
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllLines($p)
# Line 1854 (index 1853) and 1855 (index 1854)
$c[1853] = '                                                                         onclick="changeAdminUsername(<%= admin.id %>, ' + [char]39 + '<%= (admin.username || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ')" class="btn-premium btn-secondary">'
$c[1854] = 'REMOVE_LINE_A'

# Line 1875 (index 1874) and 1876 (index 1875)
$c[1874] = '                                                                           onclick="deleteAdmin(<%= admin.id %>, ' + [char]39 + '<%= (admin.username || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ')" class="btn-premium btn-delete">'
$c[1875] = 'REMOVE_LINE_B'

$c | Where-Object { $_ -ne 'REMOVE_LINE_A' -and $_ -ne 'REMOVE_LINE_B' } | Set-Content $p
