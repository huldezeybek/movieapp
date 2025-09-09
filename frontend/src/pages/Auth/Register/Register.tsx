import { useNavigate } from "react-router-dom";
import { notification, Form, Input, Button, Card, Typography } from "antd";
import { useRegisterMutation } from "../../../services/api/auth/authApi";

const { Title } = Typography;

const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();

  const [register, { isSuccess }] = useRegisterMutation();

  const onFinish = async (values: { username: string; email: string; password: string }) => {
    try {
      await register(values).unwrap();
      api.success({ message: "Kayıt başarılı", description: "Giriş sayfasına yönlendiriliyorsunuz." });
      navigate("/login");
    } catch {
      api.error({ message: "Kayıt başarısız", description: "Lütfen bilgileri kontrol edin." });
    }
  };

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
          width: 400,
          padding: 24,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          backgroundColor: "#2c2c2c"
        }}
      >
        <Title level={2} style={{ textAlign: "center", color: "white" }}>Kayıt Ol</Title>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: 20 }}
        >
          <Form.Item
            label={<span style={{ color: "white" }}>Kullanıcı Adı</span>}
            name="username"
            rules={[{ required: true, message: "Kullanıcı adı zorunlu" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={<span style={{ color: "white" }}>Email</span>}
            name="email"
            rules={[
              { required: true, message: "Email zorunlu" },
              { type: "email", message: "Geçerli bir email girin" }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={<span style={{ color: "white" }}>Şifre</span>}
            name="password"
            rules={[{ required: true, message: "Şifre zorunlu" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Kayıt Ol
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
