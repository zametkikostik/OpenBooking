import WalletConnect from '@/components/wallet-connect';

const listings = [
  { id: 1, title: 'Loft in Lisbon', city: 'Lisbon', price: '120 DAI' },
  { id: 2, title: 'Beach House in Valencia', city: 'Valencia', price: '180 EURQ' }
];

export default function HomePage() {
  return (
    <main style={{ padding: 24, maxWidth: 960, margin: '0 auto' }}>
      <h1>OpenBooking</h1>
      <p>Book with DAI/EURQ via on-chain escrow. Wallet-only authentication.</p>
      <WalletConnect />

      <section>
        <h2>Search listings</h2>
        <input placeholder="City" />
        <input placeholder="Check-in" type="date" />
        <input placeholder="Check-out" type="date" />
      </section>

      <section>
        <h2>Available properties</h2>
        {listings.map((listing) => (
          <article key={listing.id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 8 }}>
            <h3>{listing.title}</h3>
            <p>{listing.city}</p>
            <p>{listing.price}</p>
            <button>Book with escrow</button>
          </article>
        ))}
      </section>
    </main>
  );
}
