///|
/// Browser entry point, compiled with the MoonBit JS backend:
///   moon build --target js --release cmd/web
/// The generated JS registers `globalThis.__admetricAnalyze(csvText)`
/// which returns the JSON produced by the core library
/// (validation issues + week/month/quarter/year summaries).
/// web/index.html loads that script; all processing stays local.

///|
extern "js" fn register_analyze(f : (String) -> String) -> Unit =
  "(f) => { globalThis.__admetricAnalyze = f; }"

///|
fn main {
  register_analyze(fn(csv) { @lib.analyze_csv_json(csv) })
}
