import React, { useEffect, useState } from 'react';
import { Menu, Spin, ConfigProvider } from 'antd';
import axios from "axios";
import CryptocurrencyCard from "./components/CryptocurrencyCard.jsx";

const App = () => {
    const [currencies, setCurrencies] = useState([])
    const [currencyId, setCurrencyId] = useState(1)
    const [currencyData, setCurrencyData] = useState(null)

    const fetchCurrencies = () => {
        axios.get('/api/cryptocurrencies').then((response) => {
            const currenciesResponse = response.data;
            const menuItems = [
                {
                    key: 'grp',
                    label: 'Список криптовалют',
                    type: 'group',
                    children: currenciesResponse.map((item) => (
                        {key: item.id, label: item.name})
                    ),
                },
            ]
            setCurrencies(menuItems);
        })
    }

    const fetchCurrency = (id) => {
        axios.get(`/api/cryptocurrencies/${id}`).then((response) => {
            setCurrencyData(response.data)
        })
    }

    useEffect(() => {
        fetchCurrencies();
    }, [])

    useEffect(() => {
        setCurrencyData(null)
        fetchCurrency(currencyId)
    }, [currencyId])

    const onClick = e => {
        setCurrencyId(e.key)
    }

    return (
        <div className="flex">
            <ConfigProvider
            theme={{
                components: {
                    Menu: {
                        fontSize: 18,
                        groupTitleFontSize: 18,
                    },
                },
            }}
            >
                <Menu
                    onClick={onClick}
                    style={{ width: 256 }}
                    defaultSelectedKeys={['1']}
                    defaultOpenKeys={['sub1']}
                    mode="inline"
                    items={currencies}
                    className="h-screen overflow-scroll overflow-x-hidden"
                />
            </ConfigProvider>

            <div className="mx-auto my-auto">
                {currencyData ? <CryptocurrencyCard currency={currencyData} /> : <Spin size="large" />}
            </div>
        </div>
    )
}
export default App;