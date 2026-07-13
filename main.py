from typing import Any
import httpx
import asyncio




class Apartment:
    address: dict
    adType: str
    price: int
    additionalDetails: dict
    metaData: dict | None = None
    orderId: str
    userId: str



async def _fetch_payloads(url: str) -> list[dict[str, Any]]:
    async with httpx.AsyncClient(timeout=30.0) as client:
        res = await client.get(url)
        res.raise_for_status()
        data = res.json()['data']['markers']

    if isinstance(data, list):
        return [x for x in data if isinstance(x, dict)]

    if isinstance(data, dict):
        for key in ("items", "data", "results"):
            inner = data.get(key)
            if isinstance(inner, list):
                return [x for x in inner if isinstance(x, dict)]
        return [data]

    raise ValueError("External API returned unsupported JSON")



async def main():
    for num_map in range(1, 9):
        num_page = 0
        data = ""
        print(num_map)
        token1 = ""
        token = "n"
        while token != token1:
            yad2 = f"https://gw.yad2.co.il/realestate-feed/rent/map?region={num_map}&page={num_page}"
            data = await _fetch_payloads(yad2)
            if num_page == 0:
                token = data[0].get('token')
            else:
                token1 = data[0].get('token')
            print(data)
            num_page += 1


asyncio.run(main())
