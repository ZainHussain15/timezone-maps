export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="container max-w-7xl mx-auto px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TimeZone-Maps — World & US
        time zones.
      </div>
    </footer>
  );
}
