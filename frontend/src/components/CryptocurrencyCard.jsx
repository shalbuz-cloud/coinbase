import React from 'react';
import { Card, ConfigProvider } from 'antd';

const CryptocurrencyCard = (props) => {
    const currency = props.currency
    const currency_usd = props.currency.quote.USD
    const price = currency_usd.price.toFixed(2)
    const percent_change = currency_usd.percent_change_24h.toFixed(2)
    const market_cap = currency_usd.market_cap.toFixed(2)

    console.log(currency)

    const formatCurrency = (value, currency = '$') => {
        if (value === null || value === undefined || value === '') return '-'

        // null, '' - converted to 0
        const num = Number(value)
        if (isNaN(num)) return '-'

        const abs = Math.abs(num)
        let formatted, suffix = ''

        if (abs >= 1e9) {
            formatted = (num / 1e9).toFixed(2)
            suffix = 'B'
        } else if (abs >= 1e6) {
            formatted = (num / 1e6).toFixed(2)
            suffix = 'M'
        } else if (abs >= 1e3) {
            formatted = (num / 1e3).toFixed(2)
            suffix = 'K'
        } else {
            formatted = num.toFixed(2)
        }

        formatted = formatted.replace(/\.0+$|(?<=\.\d)0+$/, '')
        return `${currency}${formatted}${suffix}`
    }

    let percent_cl = ""
    { percent_change > 0 ? percent_cl += "text-green-500" : percent_cl += "text-red-500" }

    return (
        <ConfigProvider
            theme={{
                components: {
                  Card: {
                      headerHeight: 80,
                      headerFontSize: 36,
                      fontSize: 20,
                      boxShadowTertiary: "0 1px 2px 0 rgba(0, 0, 0, 0.08), 0 1px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px 0 rgba(0, 0, 0, 0.04)",
                  },
                },
            }}
        >
            <Card
                { ...props }
                title={
                    <div className="flex items-center gap-3">
                        <img src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${currency.id}.png`}
                             alt={`${currency.name} icon`}
                             // className="max-w-8"
                        />
                        <span>{ currency.name }</span>
                    </div>
                }
                variant="borderless"
                style={{ width: 500 }}
            >
                <p>Текущая цена: { formatCurrency(price) }</p>
                <p>Изменения цены за 24 часа: <span className={ percent_cl }>{ percent_change }%</span></p>
                <p>Текущая капитализация: { formatCurrency(market_cap) }</p>
                <p>{props.children}</p>
            </Card>
        </ConfigProvider>
    );
}

export default CryptocurrencyCard