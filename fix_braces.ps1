$path = "c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs"
$content = Get-Content -Path $path
$newContent = @()
for ($i = 0; $i -lt $content.Count; $i++) {
    if ($i -eq 3575) { # Line 3576
        $newContent += "                                                                                                                       <% } %>"
        $newContent += "<% } else { %>"
    } elseif ($i -ge 3576 -and $i -le 3587) {
        # Skip indices 3576 - 3587 (Lines 3577 - 3588)
        continue
    } else {
        $newContent += $content[$i]
    }
}
$newContent | Set-Content -Path $path -Encoding UTF8
