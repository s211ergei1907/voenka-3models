import { useState } from "react";
import {
  AppShell,
  Burger,
  Code,
  Divider,
  Grid,
  List,
  NavLink,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconArrowsLeftRight, IconArrowUp } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { SeismometerViewer } from "../componets/SeismometerViewer.tsx";

export default function ModelXY() {
  const [hoveredDesc, setHoveredDesc] = useState<string | null>(null);
  const [opened, { toggle }] = useDisclosure();
  const navigate = useNavigate();

  const legend = [
    "3 - Основание",
    "4 - Винты",
    "5 - Корпус",
    "6 - Шарниры",
    "7 - Осн. магнит",
    "8 - Масса",
    "9 - Доп. магнит",
    "10 - Пружина",
    "11 - Термокомпенсатор",
    "12 - Винт положения",
    "13 - Винт периода",
    "14 - Осевые арретиры",
    "15 - Центр. арретир",
    "16 - Кабель",
  ];

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 260, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header
        p="md"
        style={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Title order={2}>Сейсмоприёмник - каналы X и Y</Title>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <NavLink
          label="Горизонтальные X/Y"
          leftSection={<IconArrowsLeftRight size={20} />}
          active
          onClick={() => navigate("/xy")}
        />
        <NavLink
          label="Вертикальный Z"
          leftSection={<IconArrowUp size={20} />}
          onClick={() => navigate("/z")}
        />
        <Divider my="md" />
        <Text fw={600} size="sm">
          Обозначения деталей
        </Text>
        <List size="xs" mt="xs">
          {legend.map((item) => (
            <List.Item key={item}>{item}</List.Item>
          ))}
        </List>
      </AppShell.Navbar>

      <AppShell.Main>
        <Grid gap="lg">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper
              shadow="sm"
              radius="md"
              withBorder
              style={{ height: "calc(100vh - 100px)", overflow: "hidden" }}
            >
              <SeismometerViewer
                modelPath="/models/model_XY_kanal.glb"
                onPartHover={setHoveredDesc}
              />
            </Paper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="md">
              <Paper
                p="lg"
                radius="md"
                withBorder
                shadow="sm"
                style={{
                  position: "sticky",
                  top: 8,
                  zIndex: 1,
                  background:
                    "linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)",
                  color: "#fff",
                }}
              >
                <Title order={4} c="white">
                  Деталь под курсором
                </Title>
                <Text size="sm" c="rgba(255,255,255,0.74)" mb="xs">
                  Наведите курсор на маркер в сцене, чтобы быстро увидеть
                  описание детали.
                </Text>
                <Text size="lg" fw={600} c="white">
                  {hoveredDesc || "Наведите на кружок с номером"}
                </Text>
              </Paper>

              <Paper p="lg" radius="md" withBorder>
                <Title order={3}>Горизонтальные каналы X и Y</Title>
                <Text size="sm" c="dimmed">
                  Измеряют горизонтальные составляющие колебаний.
                </Text>
                <Divider my="sm" />
                <Text size="sm" fw={500}>
                  Принцип работы:
                </Text>
                <Text size="sm">
                  Маятник ориентирован в горизонтальной плоскости и чувствителен
                  к движениям вдоль осей X и Y.
                </Text>
                <Text size="sm" mt="sm" fw={500}>
                  Использование:
                </Text>
                <List size="sm">
                  <List.Item>Колебания зданий и инженерных сооружений</List.Item>
                  <List.Item>Вибрации конструкций</List.Item>
                  <List.Item>Сейсмика по горизонтали</List.Item>
                </List>
                <Text size="sm" mt="sm" fw={500}>
                  Физический смысл:
                </Text>
                <Text size="sm">
                  Регистрация боковых смещений для анализа устойчивости и
                  вибрационных нагрузок.
                </Text>
              </Paper>

              <Paper p="lg" radius="md" withBorder>
                <Title order={4}>Общие параметры</Title>
                <List size="sm">
                  <List.Item>
                    Диапазон частот: 0.5 - 100 Гц (основной 1-20 Гц)
                  </List.Item>
                  <List.Item>Чувствительность: около 300 В·с/м</List.Item>
                  <List.Item>
                    Порог чувствительности: 1.25 x 10^-10 м/с
                  </List.Item>
                  <List.Item>Период собственных колебаний: около 2 с</List.Item>
                </List>
                <Divider my="sm" />
                <Text size="sm" fs="italic">
                  Формула: <Code>U = K·v(t)</Code> - напряжение
                  пропорционально скорости.
                </Text>
              </Paper>
            </Stack>
          </Grid.Col>
        </Grid>
      </AppShell.Main>
    </AppShell>
  );
}
