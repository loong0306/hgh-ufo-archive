# 图像出处与数据说明

下列路径均相对于 [docs/assets](docs/assets/)。图像用于核对来源和说明差异。引用新闻图、平台封面或展览图录不表示原作者认可本项目，也不表示原作可以任意转载。

## 历史图像与对照材料

| 文件 | 署名和出处 | 能核对的内容 |
| --- | --- | --- |
| [ma.jpg](docs/assets/ma.jpg) | 麻世俊，[浙江在线采访，新浪转载](https://news.sina.com.cn/c/2010-07-10/235320652492.shtml) | 2010 年 7 月 7 日新街照片的刊载版本，白色光带上方可见红线与亮点。 |
| [plane.jpg](docs/assets/plane.jpg) | 读者小缪，[同一篇采访的第二张配图](https://news.sina.com.cn/c/2010-07-10/235320652492.shtml) | 据提供者说拍摄于 2007 年 8 月 28 日，用于比较飞机灯光的长曝光效果。 |
| [green.png](docs/assets/green.png) | 调查时收到的网传片段截图，最初上传者未核实 | 青绿色光束斜穿电线，左下和右上有亮点。 |
| [meat.png](docs/assets/meat.png) | Meat Dept.，[展览图录第 46 页节选](https://2019.fif-85.com/fr/upload/Everything_MeatDept_Catalogue_compressed.pdf#page=46) · [作品页](https://vimeo.com/135064694) | 与上述截图比对构图。图录第 48 页标注系列年份，第 61 页为创作者访谈。 |
| [lille.jpg](docs/assets/lille.jpg) | ChtiTux，[Lille helicopter Img004510.ppm.jpg](https://commons.wikimedia.org/wiki/File:Lille_helicopter_Img004510.ppm.jpg)，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，未修改 | 2007 年法国里尔的直升机灯光与下照光束。 |

## 视频条目与封面

| 文件 | 对应页面 | 限制 |
| --- | --- | --- |
| [almaty.jpg](docs/assets/almaty.jpg) | [YouTube · biPua85EtlQ](https://www.youtube.com/watch?v=biPua85EtlQ) | 页面上传日期早于 HGH 事件。地点取自视频标题。 |
| [tudou.jpg](docs/assets/tudou.jpg) | [土豆 · coHYxC6tndE 封面存档](https://web.archive.org/web/20110402031626im_/http://i01.img.tudou.com/data/imgs/i/054/767/802/p.jpg) | 120 × 90 像素，未取回完整视频。 |
| [later.jpg](docs/assets/later.jpg) | [YouTube · YnszlJC8iGs](https://www.youtube.com/watch?v=YnszlJC8iGs) | 带有优酷标志的后续转载。 |
| [corrected.jpg](docs/assets/corrected.jpg) | [YouTube · 9de44GEIPQw](https://web.archive.org/web/20100727054553/http://www.youtube.com:80/watch?v=9de44GEIPQw) | 相关标题发生过更正，画面右下方有 SkyIGR100。 |
| [youku.jpg](docs/assets/youku.jpg) | [优酷 · XMTg4MDk2NjQ0](https://web.archive.org/web/20100712195121/http://v.youku.com:80/v_show/id_XMTg4MDk2NjQ0.html) | 这张橙色弧线封面取自后期页面，不能反推首发封面。 |

封面相似、片长相近或标题相同，均不能单独确认拍摄地点和时间。转载路径和时间字段见[网络索引](docs/assets/web.csv)及[视频核对表](docs/assets/av.csv)。

## 模拟素材

- `cover.jpg` 是 AI 生成的机场夜景插图，塔台、跑道、云层和光迹均为示意。
- `crew.jpg`、`short.jpg`、`long.jpg` 是 Blender 模拟画面，用于展示驾驶舱视角和快门曝光差异。
- `approach.mp4` 为 20 秒的情景模拟，包含合成的机场与驾驶舱环境声。没有使用当班机组录音或 2010 年现场视频。

## 气象与星历

- [NOAA NCEI 年档](https://www.ncei.noaa.gov/pub/data/noaa/2010/584570-99999-2010.gz)中的合并观测可能含多个来源。提取 [当日记录](data/isd_20100707.txt) 内明确带有 `METAR ZSHC` 的报文，按 UTC 加 8 小时换算。另存的 [IEM 表](data/ZSHC_iem_20100707.csv)只供对照，其中包括英里制的换算值。
- [NASA JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html) 采用地面参照点东经 120.434°、北纬 30.2295°、海拔 7 米，未计大气折射。星历 CSV 的角度单位为度，方位从正北顺时针量起，高度以地平线为零。机组的真实位置、航向和遮挡情况未知。
