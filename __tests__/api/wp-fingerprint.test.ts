import { fingerprint } from "@/lib/wpFingerprint";
test("fingerprint reads only what the page shows", () => {
  const html = `<meta name="generator" content="WordPress 6.4.2" />
  <link rel='stylesheet' href='https://x.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=5.8.4' />
  <script src="https://x.com/wp-content/plugins/elementor/assets/js/frontend.min.js"></script>
  <link href="https://x.com/wp-content/themes/astra/style.css?ver=4.1" rel="stylesheet">`;
  const d = fingerprint(html, { server: "Apache/2.4.41", "x-content-type-options": "nosniff" });
  expect(d.isWordPress).toBe(true);
  expect(d.wpVersion).toBe("6.4.2");
  expect(d.theme).toBe("astra");
  expect(d.plugins).toEqual([{ slug: "contact-form-7", version: "5.8.4" }, { slug: "elementor", version: null }]);
  expect(d.exposedHeaders).toEqual(["server: Apache/2.4.41"]);
  expect(d.missingHeaders).not.toContain("x-content-type-options");
});
