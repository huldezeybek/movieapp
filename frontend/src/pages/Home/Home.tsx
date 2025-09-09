import "./Home.css";
import React, { useEffect } from "react";
import { Breadcrumb, Card, Pagination } from "antd";
import { PlayCircleOutlined, StarFilled } from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import movies from "../../mocks/Film.json";
import { useNavigate } from "react-router-dom";
import { useGetFilmsQuery } from "../../services/api/film/filmApi";
import MovieCard from "../../components/movieCard";

const HomePage = () => {

  const { data: movies, isLoading, isSuccess } = useGetFilmsQuery({});

  if (isLoading) {
    return <div>loading...</div>
  }

  if (isSuccess) {
    return (
      <div style={{ display: 'flex', gap: '10px', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: "center", flexWrap: 'wrap', gap: '20px' }}>
          {movies.map((movie: any) => <MovieCard movie={movie} />)}
        </div>
        <div style={{ width: '300px', height: '100vh', background: '#b5b5b5', minWidth: '150px' }}>

        </div>
      </div>
    );
  }
};

export default HomePage;

