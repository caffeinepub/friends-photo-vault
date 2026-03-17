export default function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);
  return (
    <footer className="border-t border-border bg-muted/40 mt-auto">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              Friends Photo Vault
            </h3>
            <p className="text-sm text-muted-foreground">
              A private space to share photos with your closest friends.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Features
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Private photo sharing</li>
              <li>Friend approval system</li>
              <li>Secure storage</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Security
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Internet Identity login</li>
              <li>Admin-controlled access</li>
              <li>Encrypted uploads</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
