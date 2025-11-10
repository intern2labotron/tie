import { useTranslation } from "react-i18next";
import {
  Avatar,
  Breadcrumbs,
  BreadcrumbItem,
  Button,
  Checkbox,
  Chip,
  Input,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Switch,
  Tabs,
  Tab,
} from "@heroui/react";

const ThemeGenerator = () => {
  const colors = [
    "default",
    "primary",
    "secondary",
    "success",
    "warning",
    "danger",
  ];
  const sizes = ["sm", "md", "lg"];
  const placements = [
    "top-start",
    "top",
    "top-end",
    "bottom-start",
    "bottom",
    "bottom-end",
    "right-start",
    "right",
    "right-end",
    "left-start",
    "left",
    "left-end",
  ];
  const radiusList = ["full", "lg", "md", "sm", "none"];
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-10 flex flex-col gap-12 items-center">
      <h1 className="text-3xl font-bold">
        {t("navbar.profile.theme_generator")}
      </h1>
      {/* Section 1: Avatar */}
      <section className="flex gap-3 items-center flex-wrap justify-center">
        <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
        <Avatar name="Junior" />
        <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
        <Avatar name="Jane" />
        <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" />
        <Avatar name="Joe" />
      </section>

      {/* Section 2: Breadcrumbs */}
      <section className="flex flex-col gap-3">
        {colors.map((color) => (
          <Breadcrumbs key={color} color={color}>
            <BreadcrumbItem>Home</BreadcrumbItem>
            <BreadcrumbItem>Music</BreadcrumbItem>
            <BreadcrumbItem>Artist</BreadcrumbItem>
            <BreadcrumbItem>Album</BreadcrumbItem>
            <BreadcrumbItem>Song</BreadcrumbItem>
          </Breadcrumbs>
        ))}
      </section>

      {/* Section 3: Buttons */}
      <section className="flex flex-wrap gap-4 justify-center">
        {colors.map((color) => (
          <Button key={color} className="capitalize" color={color}>
            {color}
          </Button>
        ))}
      </section>

      {/* Section 4: Checkboxes */}
      <section className="flex flex-wrap gap-4 justify-center">
        {colors.map((color) => (
          <Checkbox
            key={color}
            defaultSelected
            className="capitalize"
            color={color}
          >
            {color}
          </Checkbox>
        ))}
      </section>

      {/* Section 5: Chips */}
      <section className="flex flex-wrap gap-4 justify-center">
        {colors.map((color) => (
          <Chip key={color} className="capitalize" color={color}>
            {color}
          </Chip>
        ))}
      </section>

      {/* Section 6: Inputs */}
      <section className="flex flex-col gap-4 w-full max-w-3xl">
        {sizes.map((size) => (
          <div key={size} className="flex flex-wrap gap-4">
            <Input label="Email" size={size} type="email" />
            <Input
              label="Email"
              placeholder="Enter your email"
              size={size}
              type="email"
            />
          </div>
        ))}
      </section>

      {/* Section 7: Popover */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {placements.map((placement) => (
          <Popover key={placement} color="secondary" placement={placement}>
            <PopoverTrigger>
              <Button className="capitalize" color="secondary" variant="flat">
                {placement.replace("-", " ")}
              </Button>
            </PopoverTrigger>
            <PopoverContent>
              <div className="px-2 py-1">
                <div className="text-sm font-bold">Popover Content</div>
                <div className="text-xs text-gray-500">This is {placement}</div>
              </div>
            </PopoverContent>
          </Popover>
        ))}
      </section>

      {/* Section 8: Switches */}
      <section className="flex flex-wrap gap-4 justify-center">
        {colors.map((color) => (
          <Switch
            key={color}
            defaultSelected
            className="capitalize"
            color={color}
          >
            {color}
          </Switch>
        ))}
      </section>

      {/* Section 9: Tabs */}
      <section className="flex flex-wrap gap-4 justify-center">
        {radiusList.map((radius) => (
          <Tabs key={radius} aria-label="Tabs radius" radius={radius}>
            <Tab key="photos" title="Photos" />
            <Tab key="music" title="Music" />
            <Tab key="videos" title="Videos" />
          </Tabs>
        ))}
      </section>
    </div>
  );
};

export default ThemeGenerator;
