import { Blok } from "@/libs/types/const"
import "./style.scss"
import { TitleBlok } from "@/app/components/common/title-blok"
import ButtonRender from "@/app/components/globals/button-render"
import { VectorGraphic } from "@/app/components/globals/vector-graphic"

type PricingTableProps = {
  blok: Blok
}

const Check = () => {
  return (
    <img src="/images/svgs/check.svg"/>
  )
}

const X = () => {
  return (
    <img src="/images/svgs/x.svg" />
  )
}

export default function PricingTable({ blok }: PricingTableProps) {
  return (
    <section className="pricing-table">
      <TitleBlok
        centered
        eyebrow={blok.eyebrow}
        title={blok.title}
        text={blok.text}
      />
      <table>
        <tr>
          <th></th>
          {blok.tiers.map((item: Blok, i: number) => (
            <th key={i}>{item.title}</th>
          ))}
        </tr>
        <tr>
          <td>rate limit</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.rate_limit}</td>
          ))}
        </tr>
        <tr>
          <td>ip address limit</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.ip_address_limit}</td>
          ))}
        </tr>
        <tr>
          <td>access to ai models</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.access_to_ai_models}</td>
          ))}
        </tr>
        <tr>
          <td>pricing model</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.pricing_model}</td>
          ))}
        </tr>
        <tr>
          <td>dedicated support</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.dedicated_support ? item.dedicated_support : <X/>}</td>
          ))}
        </tr>
        <tr>
          <td></td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.dedicated_instances ? <Check/> : <X/>}</td>
          ))}
        </tr>
        <tr>
          <td>fine tuning services</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.fine_tuning_services ? <Check/> : <X/>}</td>
          ))}
        </tr>
        <tr>
          <td>full control over data</td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>{item.full_control_over_data ? <Check/> : <X/>}</td>
          ))}
        </tr>
        <tr>
          <td></td>
          {blok.tiers.map((item: Blok, i: number) => (
            <td key={i}>
              <ButtonRender buttons={item.button}/>
            </td>
          ))}
        </tr>
      </table>
    </section>
  )
}