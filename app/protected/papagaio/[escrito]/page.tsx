
export default function Page({ params }: { params: { example: string } }) {
  return <div>{params.example}</div>
}
