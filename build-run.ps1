
# Write-Output "Refrescando configuración..."
# sf modeler workspace refreshLocale

Write-Output " Limpiando workspace..."
sf modeler workspace cleanup

if ($LASTEXITCODE -ne 0) {
    Write-Error "Error durante workspace cleanup."
    exit 1
}

Write-Output " Compilando proyecto..."
sf modeler workspace build

if ($LASTEXITCODE -ne 0) {
    Write-Error "Error durante workspace build."
    exit 1
}

# ============================================================
# BRANDING GRISI - CONFIGURACION DEL HEADER
# ============================================================

Write-Output " Aplicando configuracion de branding Grisi..."

$frameworkConfig = Join-Path `
    $env:LOCALAPPDATA `
    "sf\node_modules\@ind-rcg\framework\config\styling.json"

if (Test-Path $frameworkConfig) {

    try {

        $config = Get-Content $frameworkConfig -Raw | ConvertFrom-Json

        $header = $config.componentspecificsettings.dashboard.Phone._header

        if ($null -eq $header) {
            throw "No se encontró componentspecificsettings.dashboard.Phone._header"
        }

        # Configuración logo Grisi
        $header.clientLogoLeft   = 1
        $header.clientLogoTop    = 1
        $header.clientLogoHeight = "100px"
        $header.clientLogoWidth  = "146px"

        # IMPORTANTE:
        # ui.js calcula max-height como:
        # height - clientLogoTop
        #
        # 8 - 1 = 7em
        $header.height = 8

        $config |
            ConvertTo-Json -Depth 100 |
            Set-Content -Path $frameworkConfig -Encoding UTF8

        Write-Output " Branding Grisi aplicado correctamente."
        Write-Output "   Logo: 146px x 100px"
        Write-Output "   Posición: left 1em / top 1em"
        Write-Output "   Header height: 8em"

    }
    catch {

        Write-Warning "No se pudo modificar styling.json."
        Write-Warning $_
    }

}
else {

    Write-Warning "No se encontró styling.json en:"
    Write-Warning $frameworkConfig
}


# ============================================================
# REEMPLAZAR LOGO SALESFORCE POR LOGO GRISI
# ============================================================

Write-Output " Reemplazando logo Salesforce..."

$source = Join-Path $PWD "static/img/LogoSalesforce.svg"
$destination = Join-Path $PWD "appl/build/app/clockwork/LogoSalesforce.svg"

if (!(Test-Path $source)) {

    Write-Error "No se encontró el logo origen:"
    Write-Error $source

    exit 1
}


# Crear carpeta destino si no existe
New-Item `
    -ItemType Directory `
    -Path (Split-Path $destination) `
    -Force |
    Out-Null


Copy-Item `
    -Path $source `
    -Destination $destination `
    -Force


Write-Output " Logo reemplazado con éxito."


# ============================================================
# INICIAR SERVER
# ============================================================

Write-Output " Iniciando servidor..."

sf modeler workspace server start


# Write-Output " Generando Deployment..."
# sf modeler workspace package