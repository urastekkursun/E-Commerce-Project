import { ChevronDown, LayoutGrid, List } from 'lucide-react'

// Filtre satırı, henüz bir işlevi yok.
function ShopFilterRow({ total }) {
  return (
    <div className="flex flex-col md:flex-row md:justify-between items-center gap-6 w-full max-w-[1049px] mx-auto px-6 md:px-0 py-6">
      <p className="text-h6 text-text-second">Showing all {total} results</p>

      <div className="flex flex-row items-center gap-[15px]">
        <span className="text-h6 text-text-second">Views:</span>
        <button
          type="button"
          aria-label="Grid view"
          className="flex items-center justify-center w-[46px] h-[46px] border border-border-gray rounded-[5px] text-text-dark"
        >
          <LayoutGrid size={16} />
        </button>
        <button
          type="button"
          aria-label="List view"
          className="flex items-center justify-center w-[46px] h-[46px] border border-border-gray rounded-[5px] text-text-second"
        >
          <List size={16} />
        </button>
      </div>

      <div className="flex flex-row items-stretch gap-[15px]">
        <div className="flex flex-row items-center gap-2.5 h-[50px] px-[18px] bg-input-bg border border-border-gray rounded-[5px] text-text-second">
          <label htmlFor="shop-sort" className="sr-only">
            Sort by
          </label>
          <select
            id="shop-sort"
            className="appearance-none bg-transparent outline-none text-paragraph text-text-second"
          >
            <option>Popularity</option>
          </select>
          <ChevronDown size={14} />
        </div>
        <button
          type="button"
          className="flex flex-col items-center justify-center px-5 py-2.5 bg-primary rounded-[5px] text-h6 text-white"
        >
          Filter
        </button>
      </div>
    </div>
  )
}

export default ShopFilterRow
