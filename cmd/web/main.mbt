///|
/// Browser entry point, compiled with the MoonBit JS backend:
///   moon build --target js --release cmd/web
/// Registers `globalThis.__admetricAnalyze(csvText)` and
/// `globalThis.__admetricAnalyzeTargets(csvText, targetCpa, targetRoas)`,
/// both returning the JSON produced by the core library.
/// web/index.html loads that script; all processing stays local.

///|
extern "js" fn register_analyze(f : (String) -> String) -> Unit =
  "(f) => { globalThis.__admetricAnalyze = f; }"

///|
extern "js" fn register_analyze_targets(
  f : (String, Double, Double) -> String,
) -> Unit = "(f) => { globalThis.__admetricAnalyzeTargets = f; }"

///|
fn main {
  register_analyze(fn(csv) { @lib.analyze_csvs_json(csv) })
  register_analyze_targets(fn(csv, cpa, roas) {
    @lib.analyze_csvs_json_with_targets(csv, cpa, roas)
  })
}
