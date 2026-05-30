import { getSettings } from "@/lib/settings";
import { centsToPounds } from "@/lib/money";
import { updateSettingsAction } from "@/app/admin/admin-actions";

export const dynamic = "force-dynamic";

export default async function AdminSettings() {
  const s = await getSettings();

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 font-mono text-2xl font-black uppercase tracking-tight text-zinc-100">
        Settings
      </h1>

      <form action={updateSettingsAction} className="space-y-6">
        <section className="card space-y-5 p-6">
          <h2 className="font-mono text-sm font-black uppercase tracking-widest text-acid">
            Store
          </h2>
          <div>
            <label className="label">Store name</label>
            <input name="storeName" defaultValue={s.storeName} className="input" />
          </div>
          <div>
            <label className="label">Tagline</label>
            <input name="storeTagline" defaultValue={s.storeTagline} className="input" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label">Shipping fee (£)</label>
              <input
                name="shipping"
                type="number"
                step="0.01"
                min="0"
                defaultValue={centsToPounds(s.shippingCents)}
                className="input"
              />
            </div>
            <div>
              <label className="label">Crypto discount (%)</label>
              <input
                name="cryptoDiscountPercent"
                type="number"
                min="0"
                max="100"
                defaultValue={s.cryptoDiscountPercent}
                className="input"
              />
            </div>
          </div>
        </section>

        <section className="card space-y-5 p-6">
          <h2 className="font-mono text-sm font-black uppercase tracking-widest text-acid">
            Crypto payment (stub)
          </h2>
          <div>
            <label className="label">BTC wallet</label>
            <input name="cryptoWalletBtc" defaultValue={s.cryptoWalletBtc} className="input font-mono" />
          </div>
          <div>
            <label className="label">ETH wallet</label>
            <input name="cryptoWalletEth" defaultValue={s.cryptoWalletEth} className="input font-mono" />
          </div>
        </section>

        <section className="card space-y-5 p-6">
          <h2 className="font-mono text-sm font-black uppercase tracking-widest text-acid">
            Bank transfer (stub)
          </h2>
          <div>
            <label className="label">Account name</label>
            <input name="bankAccountName" defaultValue={s.bankAccountName} className="input" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label">Sort code</label>
              <input name="bankSortCode" defaultValue={s.bankSortCode} className="input font-mono" />
            </div>
            <div>
              <label className="label">Account number</label>
              <input name="bankAccountNumber" defaultValue={s.bankAccountNumber} className="input font-mono" />
            </div>
          </div>
        </section>

        <button type="submit" className="btn btn-acid">
          Save settings
        </button>
      </form>
    </div>
  );
}
