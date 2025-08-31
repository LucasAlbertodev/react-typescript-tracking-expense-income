import {formatCurrency} from '../helpers/index'

type AmountProps = {
    label?:string;
    amount: number
}

export default function AmountDisplay({label, amount}:AmountProps) {
  return (
    <p className=" text-2xl bg-blue-600 font-bold">
        {label && `${label}:`}
        <span className="font-black">{formatCurrency(amount)}</span>
    </p>
  )
}
