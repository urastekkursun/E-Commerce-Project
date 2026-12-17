// Şimdilik sadece görünüm, tasarımdaki gibi 2. sayfa seçili.
const cell = 'flex flex-row items-center justify-center py-[25px] border text-link'

function Pagination() {
  return (
    <nav
      aria-label="Pagination"
      className="flex flex-row items-stretch bg-white border border-muted rounded-[7px] shadow-[0px_2px_4px_rgba(0,0,0,0.1)] overflow-hidden"
    >
      <button type="button" disabled className={`${cell} px-[25px] bg-light-gray border-muted text-muted`}>
        First
      </button>
      <button type="button" className={`${cell} px-5 bg-white border-border-gray text-primary`}>
        1
      </button>
      <button
        type="button"
        aria-current="page"
        className={`${cell} px-5 bg-primary border-border-gray text-white`}
      >
        2
      </button>
      <button type="button" className={`${cell} px-5 bg-white border-border-gray text-primary`}>
        3
      </button>
      <button type="button" className={`${cell} px-[25px] bg-white border-border-gray text-primary`}>
        Next
      </button>
    </nav>
  )
}

export default Pagination
