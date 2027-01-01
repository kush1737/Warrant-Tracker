export default function Footer() {
  return (
    <footer className="border-t glass-card mt-10 py-4 text-center text-sm text-white">
      © {new Date().getFullYear()} Bill Vault — Never lose a bill, never miss a warranty.
    </footer>
  );
}