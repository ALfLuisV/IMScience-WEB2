"use client";
import React, { useRef, useEffect, useState } from 'react';
import {
    SearchOutlined,
    DeleteOutlined,
    EditOutlined,
    PlusOutlined,
    UploadOutlined
} from '@ant-design/icons';
import {
    Button,
    Input,
    DatePicker,
    ConfigProvider,
    Form,
} from 'antd';
const { TextArea } = Input;
import axios from 'axios';

export default function AddMemberModal({ close }) {
    const [internalForm] = Form.useForm();
    const internalValues = Form.useWatch([], internalForm);
    const values = internalValues;

    async function addNews(news) {
        try {
            if (!news) {
                console.error('No news data provided');
                return;
            }

            let addNews = await axios.post(
                'http://localhost:7777/news/addNews',
                news,
            );

            console.log('News added successfully:', addNews.data);
            // close(); // Fecha o modal após sucesso

        } catch (error) {
            console.error('Error adding news:', error);
            alert('Error adding news: ' + error.message);
        }
    }

    return (
        <ConfigProvider
            theme={{
                components: {
                    Button: {
                        primaryShadow: '#156D86',
                        colorPrimary: '#156D86',
                        colorPrimaryHover: '#12576b',
                        colorPrimaryActive: '#104c5e',
                        colorPrimaryBg: '#156D86',
                        colorPrimaryBgHover: '#12576b',
                        colorPrimaryBgActive: '#104c5e',
                    },
                    Radio: {
                        colorPrimary: '#156D86',
                        buttonSolidCheckedBg: '#fff',
                        buttonSolidCheckedColor: '#156D86',
                        buttonSolidCheckedBorderColor: '#156D86',
                        buttonSolidCheckedShadow: '0 0 0 2px #156D8633',
                    }
                },
            }}
        >
            <div>
                <div id='internalFormDiv' style={{ display: 'block' }}>
                    <Form form={internalForm} layout="vertical" variant='filled' wrapperCol={{ offset: 2, span: 22 }}>
                        <Form.Item
                            label="Tittle:"
                            name="tittle"
                            rules={[{ required: true, message: 'Please input news tittle!' }]}
                        >
                            <Input />
                        </Form.Item>
                            <Form.Item label="News Date:" name="date" rules={[{ required: true, message: 'Please input news date!' }]}>
                                <DatePicker />
                            </Form.Item>
                        <Form.Item label="Description:" name="description" >
                            <TextArea rows={4} />
                        </Form.Item>
                        <Form.Item
                            label="Tags:"
                            name="tags"
                        >
                            <Input />
                        </Form.Item>
                    </Form>
                </div>
                <Form.Item style={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'end' }}>
                    <Button key="back" type="primary" danger onClick={(e) => { close() }}>
                        Cancel
                    </Button>
                    <Button key="add"
                        style={{ marginLeft: '10px' }}
                        type="primary"
                        onClick={(e) => {
                            if (values) {
                                addNews(values);
                            } else {
                                alert('No form values to submit');
                            }
                        }}
                    >
                        Add News
                    </Button>
                </Form.Item>
            </div>
        </ConfigProvider>
    );
}
