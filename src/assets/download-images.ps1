# Download Images Script
$imagesFolder = "public/images"

# Create images folder if it doesn't exist
if (-not (Test-Path $imagesFolder)) {
    New-Item -ItemType Directory -Path $imagesFolder
}

Write-Host "Downloading images..." -ForegroundColor Green

# Download all images
$images = @{
    "birds-background.png" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/cipt1gqo_Background.png"
    "children-background.png" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/fwhlj2d6_Background%2BShadow.png"
    "flower-icon.png" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/i3tmeerq_image%20%285%29.png"
    "sun-icon.png" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/tvnicxgo_image%20%284%29.png"
    "logo.png" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/jtv36p71_image%20%281%29.png"
    "kid1.jpeg" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/acaab8l9_WhatsApp%20Image%202025-12-14%20at%2021.11.09.jpeg"
    "kid2.jpeg" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/wj9061og_WhatsApp%20Image%202025-12-14%20at%2021.11.10%20%281%29.jpeg"
    "kid3.jpeg" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/fwg9llu7_WhatsApp%20Image%202025-12-14%20at%2021.11.10.jpeg"
    "kid4.jpeg" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/59q04spf_WhatsApp%20Image%202025-12-14%20at%2021.11.11.jpeg"
    "kid5.jpeg" = "https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/62fkjyms_WhatsApp%20Image%202025-12-14%20at%2021.11.12.jpeg"
}

foreach ($file in $images.Keys) {
    $url = $images[$file]
    $output = "$imagesFolder/$file"
    
    Write-Host "Downloading $file..." -ForegroundColor Yellow
    
    try {
        Invoke-WebRequest -Uri $url -OutFile $output
        Write-Host "✓ $file downloaded" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to download $file" -ForegroundColor Red
    }
}

Write-Host "`nAll images downloaded successfully!" -ForegroundColor Green
Write-Host "Check the public/images folder" -ForegroundColor Cyan