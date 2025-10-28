import type { Product } from "../types";

interface Props {
  product: Product;
  onSave: (p: Product) => void;
  onClose: () => void;
}

export const ModalForm = ({ product, onSave, onClose }: Props) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(product);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-lg w-80 animate-fadeIn"
      >
        <h2 className="text-xl font-semibold mb-4">Edit Produk</h2>
        <input
          name="title"
          defaultValue={product.title}
          className="border p-2 w-full mb-3"
          onChange={(e) => (product.title = e.target.value)}
        />
        <input
          name="price"
          type="number"
          defaultValue={product.price}
          className="border p-2 w-full mb-3"
          onChange={(e) => (product.price = +e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1 border rounded">
            Batal
          </button>
          <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
};
