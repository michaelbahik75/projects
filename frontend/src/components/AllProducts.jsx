import { Card, Image, Text } from "@mantine/core";

function AllProducts() {
  const products = [{
    name: "Jersey",
    moq: 100,
    price: 1800,
    image: "https://images.unsplash.com/photo-1577212017184-80cc0da11082?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Bag",
    moq: 100,
    price: 2000,
    image: "https://images.unsplash.com/photo-1705909237050-7a7625b47fac?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "T-shirt",
    moq: 100,
    price: 1200,
    image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Denim",
    moq: 100,
    price: 1500,
    image: "https://images.unsplash.com/photo-1537465978529-d23b17165b3b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
  ]
  return (
    <>
      <div className="grid grid-cols-4 h-full w-full overflow-hidden p-10 gap-4 rounded-2xl ">
        {products.map((item, index) => (
          <Card
            key={index}
            shadow="sm"
            padding="xl"
            component="a"
            target="_blank"
          >

            <Card.Section>
              <Image
                src={item.image}
                h={300}
                alt="No way!"
              />
            </Card.Section>
            <Text fw={500} size="xl" mt="md">
              {item.name}
            </Text>
            <Text fw={500} size="md" mt="md">
              MOQ: {item.moq}
            </Text>
            <Text fw={500} size="md" mt="md">
              Rs- {item.price}
            </Text>
          </Card>

        )
        )
        }

      </div>
      <div className="flex justify-center">
        <button className="border border-solid bg-white text-black rounded-lg px-6 py-2">
          View All Products
        </button>
      </div>

    </>
  );
}
export default AllProducts;
