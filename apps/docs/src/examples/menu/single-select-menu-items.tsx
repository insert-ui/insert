import { Popover } from "react-aria-components/Popover";
import type { Selection } from "react-aria-components";
import { Box, Button, Icon, Menu, MenuItem, MenuSeparator, MenuTrigger } from "@insert-ui/react";
import IconChartBar from "@tabler/icons-react/icons/IconChartBar";
import IconChartLine from "@tabler/icons-react/icons/IconChartLine";
import IconChartPie from "@tabler/icons-react/icons/IconChartPie";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconList from "@tabler/icons-react/icons/IconList";
import IconTable from "@tabler/icons-react/icons/IconTable";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const [keys, setKeys] = useState<Selection>(new Set());
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="secondary">
            Display view <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu
              aria-label="Display view"
              onSelectionChange={setKeys}
              selectedKeys={keys}
              selectionMode="single"
            >
              <MenuItem id="table" textValue="Data grid">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconTable} />
                  Data grid
                </Box>
              </MenuItem>
              <MenuItem id="chartbar" textValue="Bar chart">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconChartBar} />
                  Bar chart
                </Box>
              </MenuItem>
              <MenuItem id="chartline" textValue="Line chart">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconChartLine} />
                  Line chart
                </Box>
              </MenuItem>
              <MenuItem id="chartpie" isDisabled textValue="Pie chart">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconChartPie} />
                  Pie chart
                </Box>
              </MenuItem>
              <MenuSeparator />
              <MenuItem id="list" textValue="List">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconList} />
                  List
                </Box>
              </MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
