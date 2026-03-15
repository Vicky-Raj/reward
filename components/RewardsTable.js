import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import {
    Table,
    Button,
    Modal,
    Form,
    Input,
    DatePicker,
    Select,
    Typography,
    Popconfirm,
    Space,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

// const GET_REWARDS = gql`
//     query GetRewards {
//         rewards {
//             id
//             date
//             status
//             type
//             reason
//             description
//             comments
//         }
//     }
// `;

// const CREATE_REWARD = gql`
//     mutation CreateReward($input: CreateRewardInput!) {
//         createReward(input: $input) {
//             id
//             date
//             status
//             type
//             reason
//             description
//             comments
//         }
//     }
// `;

// const DELETE_REWARD = gql`
//     mutation DeleteReward($id: Int!) {
//         deleteReward(id: $id) {
//             id
//         }
//     }
// `;

// const UPDATE_REWARD = gql`
//     mutation UpdateReward($id: Int!, $input: UpdateRewardInput!) {
//         updateReward(id: $id, input: $input) {
//             id
//             date
//             status
//             type
//             reason
//             description
//             comments
//         }
//     }
// `;

export default function RewardsTable() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingReward, setEditingReward] = useState(null);
    const [form] = Form.useForm();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    // const { data, loading } = useQuery(GET_REWARDS);
    // const [createReward, { loading: creating }] = useMutation(CREATE_REWARD, {
    //     refetchQueries: [{ query: GET_REWARDS }],
    // });
    // const [updateReward, { loading: updating }] = useMutation(UPDATE_REWARD, {
    //     refetchQueries: [{ query: GET_REWARDS }],
    // });
    // const [deleteReward] = useMutation(DELETE_REWARD, {
    //     refetchQueries: [{ query: GET_REWARDS }],
    // });

    const openCreate = () => {
        setEditingReward(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const openEdit = (record) => {
        setEditingReward(record);
        form.setFieldsValue({
            ...record,
            date: dayjs(Number(record.date) || record.date),
        });
        setIsModalOpen(true);
    };
    const onDelete = async (id) => {
        await fetch("/api/reward", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id }),
        });
        await fetch("/api/reward")
            .then((res) => res.json())
            .then((data) => {
                setData(data.rewards);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    const handleSubmit = async () => {
        const values = await form.getFieldsValue();
        const input = {
            ...values,
            date: values.date.toISOString(),
            id: editingReward.id || "",
        };
        if (editingReward) {
            //TODO:update
        } else {
            await fetch("/api/reward", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(input),
            });
        }
        form.resetFields();
        setEditingReward(null);
        setIsModalOpen(false);
        await fetch("/api/reward")
            .then((res) => res.json())
            .then((data) => {
                setData(data.rewards);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    const handleCancel = () => {
        form.resetFields();
        setEditingReward(null);
        setIsModalOpen(false);
    };

    useEffect(() => {
        setLoading(true);
        fetch("/api/reward")
            .then((res) => res.json())
            .then((data) => {
                setData(data.rewards);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const columns = [
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
            render: (text) => dayjs(Number(text) || text).format("YYYY-MM-DD"),
        },
        { title: "Status", dataIndex: "status", key: "status" },
        { title: "Type", dataIndex: "type", key: "type" },
        { title: "Reason", dataIndex: "reason", key: "reason" },
        { title: "Description", dataIndex: "description", key: "description" },
        { title: "Comments", dataIndex: "comments", key: "comments" },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => openEdit(record)}
                    >
                        Edit
                    </Button>
                    <Popconfirm
                        title="Delete this reward?"
                        onConfirm={() =>
                            // deleteReward({ variables: { id: record.id } })
                            onDelete(record.id)
                        }
                    >
                        <Button type="link" danger icon={<DeleteOutlined />}>
                            Delete
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: 32, maxWidth: 1200, margin: "0 auto" }}>
            <Typography.Title level={2}>Rewards</Typography.Title>

            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={openCreate}
                style={{ marginBottom: 16 }}
            >
                Record Reward
            </Button>

            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                loading={loading}
            />

            <Modal
                title={editingReward ? "Edit Reward" : "Record Reward"}
                open={isModalOpen}
                onOk={handleSubmit}
                confirmLoading={creating || updating}
                onCancel={handleCancel}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="date"
                        label="Date"
                        rules={[{ required: true }]}
                    >
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>
                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Select
                            options={[
                                { value: "Pending", label: "Pending" },
                                { value: "Approved", label: "Approved" },
                                { value: "Rejected", label: "Rejected" },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        name="type"
                        label="Type"
                        rules={[{ required: true }]}
                    >
                        <Select
                            options={[
                                { value: "Bonus", label: "Bonus" },
                                { value: "Recognition", label: "Recognition" },
                                { value: "Gift", label: "Gift" },
                                { value: "Other", label: "Other" },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        name="reason"
                        label="Reason"
                        rules={[{ required: true }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="description"
                        label="Description"
                        rules={[{ required: true }]}
                    >
                        <Input.TextArea rows={3} />
                    </Form.Item>
                    <Form.Item name="comments" label="Comments">
                        <Input.TextArea rows={2} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
