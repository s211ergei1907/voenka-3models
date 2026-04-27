import {useState} from 'react';
import {AppShell, Burger, Code, Divider, Grid, List, NavLink, Paper, Stack, Text, Title} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {IconArrowsLeftRight, IconArrowUp} from '@tabler/icons-react';
import {useNavigate} from 'react-router-dom';
import {SeismometerViewer} from "../componets/SeismometerViewer.tsx";


export default function ModelZ() {
    const [hoveredDesc, setHoveredDesc] = useState<string | null>(null);
    const [opened, {toggle}] = useDisclosure();
    const navigate = useNavigate();

    const legend = [
        '5 – Корпус',
        '6 – Упругие шарниры / ось маятника',
        '8 – Инерционная масса',
        '9 – Дополнительный магнит',
        '10 – Астазирующая пружина',
        '11 – Температурный компенсатор',
        '13 – Винт регулировки периода',
        '14 – Осевые арретиры',
        '15 – Центральный арретир',
        '19 – Шкала положения маятника',
    ];

    return (
        <AppShell
            header={{height: 60}}
            navbar={{width: 260, breakpoint: 'sm', collapsed: {mobile: !opened}}}
            padding="md"
        >
            <AppShell.Header p="md" style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm"/>
                <Title order={2}>Сейсмоприёмник – канал Z (вертикальный)</Title>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <NavLink
                    label="Горизонтальные X/Y"
                    leftSection={<IconArrowsLeftRight size={20}/>}
                    onClick={() => navigate('/xy')}
                />
                <NavLink
                    label="Вертикальный Z"
                    leftSection={<IconArrowUp size={20}/>}
                    active
                    onClick={() => navigate('/z')}
                />
                <Divider my="md"/>
                <Text fw={600} size="sm">Обозначения деталей</Text>
                <List size="xs" mt="xs">
                    {legend.map((item, i) => <List.Item key={i}>{item}</List.Item>)}
                </List>
            </AppShell.Navbar>

            <AppShell.Main>
                <Grid gap="lg">
                    <Grid.Col span={{base: 12, md: 6}}>
                        <Paper shadow="sm" radius="md" withBorder
                               style={{height: 'calc(100vh - 100px)', overflow: 'hidden'}}>
                            <SeismometerViewer
                                modelPath="/models/model_z.glb"
                                onPartHover={setHoveredDesc}
                            />
                        </Paper>
                    </Grid.Col>
                    <Grid.Col span={{base: 12, md: 6}}>
                        <Stack gap="md">
                            <Paper p="lg" radius="md" withBorder>
                                <Title order={3}>📐 Вертикальный канал Z</Title>
                                <Text size="sm" c="dimmed">Измеряет вертикальную составляющую колебаний</Text>
                                <Divider my="sm"/>
                                <Text size="sm" fw={500}>Принцип работы:</Text>
                                <Text size="sm">Маятник ориентирован по вертикали, регистрирует подъём/опускание
                                    поверхности.</Text>
                                <Text size="sm" mt="sm" fw={500}>Использование:</Text>
                                <List size="sm">
                                    <List.Item>Классическая сейсмика</List.Item>
                                    <List.Item>Колебания грунта вверх-вниз</List.Item>
                                    <List.Item>Сейсмические волны и ударные воздействия</List.Item>
                                </List>
                                <Text size="sm" mt="sm" fw={500}>Физический смысл:</Text>
                                <Text size="sm">Ключевой канал для анализа сейсмических волн и вертикальных
                                    перемещений.</Text>
                            </Paper>

                            <Paper p="lg" radius="md" withBorder>
                                <Title order={4}>⚡ Общие параметры</Title>
                                <List size="sm">
                                    <List.Item>Диапазон частот: 0.5 – 100 Гц (основной 1–20 Гц)</List.Item>
                                    <List.Item>Чувствительность: ≈ 300 В·с/м</List.Item>
                                    <List.Item>Порог чувствительности: 1.25×10⁻¹⁰ м/с</List.Item>
                                    <List.Item>Период собственных колебаний: ≈ 2 с</List.Item>
                                </List>
                                <Divider my="sm"/>
                                <Text size="sm" fs="italic">Формула: <Code>U = K·v(t)</Code> – напряжение
                                    пропорционально скорости</Text>
                            </Paper>

                            <Paper p="lg" radius="md" withBorder bg="gray.0">
                                <Title order={5}>🔍 Деталь под курсором</Title>
                                <Text size="lg" fw={500} c="blue">{hoveredDesc || 'Наведите на кружок с номером'}</Text>
                            </Paper>
                        </Stack>
                    </Grid.Col>
                </Grid>
            </AppShell.Main>
        </AppShell>
    );
}