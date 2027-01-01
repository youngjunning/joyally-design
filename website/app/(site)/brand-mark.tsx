export function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" fill="currentColor" aria-hidden="true">
      {Array.from({length:8},(_,i)=><path key={i} d="M20 20 C14 19 12 10 18 1 C24 2 28 11 20 20Z" transform={'rotate('+i*45+' 20 20)'}/>)}
    </svg>
  )
}
