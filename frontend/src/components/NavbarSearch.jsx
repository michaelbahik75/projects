import { TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react"

function NavbarSearch(){
    return(
        <>
        <TextInput
            leftSection={<IconSearch size={16}/>}
            placeholder="Search Products..."
            radius="xl"
            size="sm"
            styles={{
                input: {
                    backgroundColor: "rgba(255,255,255,0.1)",
                    color: "white",
                },
            }}
            />
        </>
    )
}
export default NavbarSearch