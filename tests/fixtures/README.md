# Recorded-payload fixtures (Track D dry-run evidence)

`wb-gdp-growth-recorded-shape.json` and `wb-gdp-growth-revised.json`
mirror the World Bank WDI API response *shape* for
NY.GDP.MKTP.KD.ZG / EGY so the update cycle can be dry-run end to end
(fetch substitute → validate → quarantine/publish/rollback) without
network access or repository-owner workflow permission.

Values are synthetic test values, NOT claimed World Bank observations,
and must never be published as data. The real cycle fetches
https://api.worldbank.org (CC BY 4.0) only when the owner activates
the workflow. صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي.
