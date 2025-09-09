import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import Router from '../router/Router';
import { store } from '../store/store';

const BCProvider = () => {

    return (
        <BrowserRouter>
            <Provider store={store}>
                <ConfigProvider >
                    <Routes>
                        <Route path="/*" element={<Router />} />
                    </Routes>
                </ConfigProvider>
            </Provider>
        </BrowserRouter>
    );
};

export default BCProvider;

