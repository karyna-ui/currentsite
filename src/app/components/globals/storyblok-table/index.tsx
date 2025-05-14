import { Blok } from "@/libs/types/const"

type StoryblokTableProps = {
  blok: Blok
}

export default function StoryblokTable({ blok } : StoryblokTableProps) {

  console.log(blok)

  return (
    <table>
      <tr>
        {blok.thead.map((th: Blok, i: number) => (
          <th key={i}>{th.value}</th>
        ))}
      </tr>
      {blok.tbody.map((row: Blok, row_i: number) => (
        <tr key={row_i}>
          {row.body.map((item: Blok, i: number) => (
            <td key={i}>{item.value}</td>
          ))}
        </tr>
      ))}

    </table>
  )
}