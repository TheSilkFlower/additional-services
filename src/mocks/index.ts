export type ServiceItem = {
    id: number,
    name: string,
    price: number
}

export type ServiceItemList = ServiceItem[]

export const services: ServiceItemList = [
    {
        id: 1,
        name: 'Выбор места',
        price: 2000
    },
    {
        id: 2,
        name: 'Багаж сверх нормы',
        price: 3000
    },
    {
        id: 3,
        name: 'Пересадочный сервис',
        price: 1500
    },
    {
        id: 4,
        name: 'Обед или ужин на борту',
        price: 800
    },
    {
        id: 5,
        name: 'Дополнительные мили/баллы',
        price: 500
    },
    {
        id: 6,
        name: 'Услуги бизнес-зала (lounge)',
        price: 2500
    },
    {
        id: 7,
        name: 'Приоритетная посадка',
        price: 1200
    },
    {
        id: 8,
        name: 'Услуги по перевозке животных',
        price: 4000
    },
    {
        id: 9,
        name: 'Экспресс-досмотр и оформление документов',
        price: 1000
    },
]
