
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$content = [System.IO.File]::ReadAllText($p)
$old = ".replace(/'/g, \"`r`n                                                                         \\'\")"
$new = ".replace(/'/g, \"\\\\''\")"
if ($content.Contains($old)) {
    $content = $content.Replace($old, $new)
    [System.IO.File]::WriteAllText($p, $content)
    Write-Output "Fixed CRLF"
} else {
    $old = ".replace(/'/g, \"`n                                                                         \\'\")"
    if ($content.Contains($old)) {
        $content = $content.Replace($old, $new)
        [System.IO.File]::WriteAllText($p, $content)
        Write-Output "Fixed LF"
    } else {
        Write-Output "Not found"
    }
}
