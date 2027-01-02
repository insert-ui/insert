import { Menu, MenuBadge, MenuItem } from "./index.ts";

// @ts-expect-error The app supplies the translated button name.
<MenuBadge>Travail</MenuBadge>;

// @ts-expect-error Use React Aria's disabled state.
<MenuItem disabled>Copier</MenuItem>;

// @ts-expect-error Use href for links.
<MenuItem as="a">Accueil</MenuItem>;

<Menu aria-label="Actions" items={[{ id: "copy", label: "Copier" }]}>
  {(item) => <MenuItem id={item.id}>{item.label}</MenuItem>}
</Menu>;

<Menu
  aria-label="Actions"
  className={({ isEmpty }) => (isEmpty ? "empty" : "full")}
  style={({ isEmpty }) => ({ opacity: isEmpty ? 0.5 : 1 })}
>
  <MenuItem
    className={({ isSelected }) => (isSelected ? "on" : "off")}
    id="one"
    style={({ isDisabled }) => ({ opacity: isDisabled ? 0.4 : 1 })}
  >
    One
  </MenuItem>
</Menu>;
