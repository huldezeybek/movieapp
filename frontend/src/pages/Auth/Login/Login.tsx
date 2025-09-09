import { useNavigate } from "react-router-dom";
import { notification, Form, Input, Button, Card, Typography } from "antd";
import { useLoginMutation } from "../../../services/api/auth/authApi";

const { Title } = Typography;

const Login = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();

  const [login, { isSuccess, data }] = useLoginMutation();

  const onFinish = async (values: { username: string; password: string }) => {
    try {
      await login({ username: values.username, password: values.password }).unwrap();
      api.success({ message: "Başarılı giriş" });
    } catch {
      api.error({ message: "Giriş başarısız", description: "Kullanıcı adı veya şifre hatalı." });
    }
  };

  if (isSuccess && data?.userId) {
    localStorage.setItem("token", data.userId);
    navigate("/");
  }

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#1e1e1e"
    }}>
      {contextHolder}
      <Card
        style={{
          width: 360,
          padding: 24,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          backgroundColor: "#2c2c2c"
        }}
      >
        <Title level={2} style={{ textAlign: "center", color: "white" }}>Giriş Yap</Title>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: 20 }}
        >
          <Form.Item
            label={<span style={{ color: "white" }}>Kullanıcı Adı</span>}
            name="username"
            rules={[{ required: true, message: "Kullanıcı adı gerekli" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={<span style={{ color: "white" }}>Şifre</span>}
            name="password"
            rules={[{ required: true, message: "Şifre gerekli" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Giriş Yap
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
