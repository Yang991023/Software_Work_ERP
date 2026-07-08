const pptxgen = require('pptxgenjs');

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';

const PRIMARY_COLOR = '4A90D9';
const PRIMARY_DARK = '2E5090';
const ACCENT_COLOR = '52C41A';

pres.defineSlideMaster({
  title: 'MASTER_SLIDE',
  background: { color: 'FFFFFF' },
  objects: [
    {
      rect: {
        x: 0, y: 0, w: 13.33, h: 0.625,
        fill: { color: PRIMARY_COLOR },
        line: { width: 0 }
      }
    },
    {
      text: {
        text: '新一代财务ERP核心系统',
        options: {
          x: 0.5, y: 0.15,
          fontSize: 12,
          fontFace: '微软雅黑',
          color: 'FFFFFF',
          bold: true
        }
      }
    },
    {
      rect: {
        x: 11, y: 0.15, w: 2, h: 0.3,
        fill: { color: 'FFFFFF' },
        line: { color: PRIMARY_COLOR, width: 1 }
      }
    },
    {
      text: {
        text: '统一序列配置管理',
        options: {
          x: 11.15, y: 0.18,
          fontSize: 10,
          fontFace: '微软雅黑',
          color: PRIMARY_COLOR,
          bold: true
        }
      }
    },
    {
      line: {
        x1: 0, y1: 7.5, x2: 13.33, y2: 7.5,
        color: 'E0E0E0', width: 1
      }
    }
  ]
});

let slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('统一序列配置管理系统', {
  x: 2, y: 2,
  fontSize: 36,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});
slide.addText('Unified Sequence Configuration Management System', {
  x: 2, y: 2.7,
  fontSize: 18,
  fontFace: 'Arial',
  color: '666666'
});
slide.addText('汇报人：系统开发团队', {
  x: 2, y: 5.5,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: '666666'
});
slide.addText('日期：2026年5月', {
  x: 2, y: 6,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: '666666'
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('目录', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});
slide.addText([
  { text: '1. 项目概述', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } },
  { text: '2. 系统功能', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } },
  { text: '3. 核心特性', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } },
  { text: '4. 业务规则', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } },
  { text: '5. 界面预览', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } },
  { text: '6. 总结', options: { fontSize: 20, fontFace: '微软雅黑', color: '333333', bold: true, bullet: { indent: 0.5 } } }
], {
  x: 1.5, y: 2.2, w: 8, h: 4,
  margin: [0.5, 0, 0, 0]
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('项目概述', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('项目背景', {
  x: 1.5, y: 2.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});
slide.addText('统一序列配置管理系统是新一代财务ERP核心系统的重要组成部分，用于管理和配置各类业务序列的生成规则，为企业提供统一、灵活的序列生成能力。', {
  x: 1.5, y: 2.8, w: 10,
  fontSize: 16,
  fontFace: '微软雅黑',
  color: '333333',
  lineSpacing: 1.8
});

slide.addText('系统目标', {
  x: 1.5, y: 4.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});
slide.addText([
  { text: '提供统一的序列配置管理界面', options: { fontSize: 16, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '支持灵活的序列生成规则配置', options: { fontSize: 16, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '实现序列配置的增删改查功能', options: { fontSize: 16, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '支持配置项的灵活组合与排序', options: { fontSize: 16, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } }
], {
  x: 1.5, y: 4.8, w: 8, h: 2,
  margin: [0.5, 0, 0, 0]
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('系统功能', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 1.5, y: 2.2, w: 3.5, h: 2,
  fill: { color: PRIMARY_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('菜单管理', {
  x: 2.6, y: 2.8,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('三级菜单结构', {
  x: 2.1, y: 3.3,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 5.5, y: 2.2, w: 3.5, h: 2,
  fill: { color: PRIMARY_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('配置管理', {
  x: 6.6, y: 2.8,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('增删改查操作', {
  x: 6.1, y: 3.3,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 9.5, y: 2.2, w: 3.5, h: 2,
  fill: { color: PRIMARY_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('序列生成', {
  x: 10.6, y: 2.8,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('动态规则组合', {
  x: 10.1, y: 3.3,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 1.5, y: 5, w: 3.5, h: 2,
  fill: { color: ACCENT_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('筛选查询', {
  x: 2.6, y: 5.6,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('多条件组合', {
  x: 2.1, y: 6.1,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 5.5, y: 5, w: 3.5, h: 2,
  fill: { color: ACCENT_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('实时预览', {
  x: 6.6, y: 5.6,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('配置即时反馈', {
  x: 6.1, y: 6.1,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 9.5, y: 5, w: 3.5, h: 2,
  fill: { color: ACCENT_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('层级管理', {
  x: 10.6, y: 5.6,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('全局/特定配置', {
  x: 10.1, y: 6.1,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('核心特性', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('配置项类型', {
  x: 1.5, y: 2.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});

slide.addShape(pres.ShapeType.rect, {
  x: 1.5, y: 3, w: 10.5, h: 3.5,
  fill: { color: 'F8FAFC' },
  line: { color: 'E2E8F0', width: 1 }
});

slide.addText('类型', {
  x: 2, y: 3.3,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});
slide.addText('说明', {
  x: 5, y: 3.3,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});
slide.addText('示例', {
  x: 8.5, y: 3.3,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('常量', { x: 2, y: 4, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('自定义文本值', { x: 5, y: 4, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('ORD、USER', { x: 8.5, y: 4, fontSize: 14, fontFace: '微软雅黑', color: '333333' });

slide.addText('自增', { x: 2, y: 4.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('设置序号位数(1-20位)', { x: 5, y: 4.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('000001', { x: 8.5, y: 4.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });

slide.addText('变量', { x: 2, y: 5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('参数传递名称', { x: 5, y: 5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('{dept}', { x: 8.5, y: 5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });

slide.addText('日期', { x: 2, y: 5.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('多种格式选择', { x: 5, y: 5.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('YYYYMMDD', { x: 8.5, y: 5.5, fontSize: 14, fontFace: '微软雅黑', color: '333333' });

slide.addText('UUID', { x: 2, y: 6, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('自动生成', { x: 5, y: 6, fontSize: 14, fontFace: '微软雅黑', color: '333333' });
slide.addText('xxxxxxxx-xxxx', { x: 8.5, y: 6, fontSize: 14, fontFace: '微软雅黑', color: '333333' });

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('业务规则', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('序列生成规则', {
  x: 1.5, y: 2.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});

slide.addShape(pres.ShapeType.rect, {
  x: 1.5, y: 3, w: 10.5, h: 1.5,
  fill: { color: 'FFF7E6' },
  line: { color: 'FFB347', width: 1 }
});
slide.addText('示例：ORD-20250101-000001', {
  x: 2, y: 3.5,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText([
  { text: 'ORD：常量', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '20250101：日期（YYYYMMDD格式）', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '000001：6位自增序号', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '-：连接符', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } }
], {
  x: 1.5, y: 5, w: 8, h: 2,
  margin: [0.5, 0, 0, 0]
});

slide.addText('层级规则', {
  x: 6.5, y: 5,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 6.5, y: 5.6, w: 3, h: 1,
  fill: { color: PRIMARY_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('全局配置', {
  x: 7.4, y: 5.9,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('适用于所有业务场景', {
  x: 6.5, y: 6.8,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: '666666'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 10, y: 5.6, w: 3, h: 1,
  fill: { color: '#FAAD14' },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('特定配置', {
  x: 10.9, y: 5.9,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('指定层级值，特定场景', {
  x: 10, y: 6.8,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: '666666'
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('界面预览', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('主界面布局', {
  x: 1.5, y: 2.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});

slide.addShape(pres.ShapeType.rect, {
  x: 1.5, y: 3, w: 10.5, h: 3.5,
  fill: { color: 'F8FAFC' },
  line: { color: 'E2E8F0', width: 1 }
});

slide.addShape(pres.ShapeType.rect, {
  x: 1.7, y: 3.2, w: 10.1, h: 0.6,
  fill: { color: PRIMARY_COLOR },
  line: { width: 0 }
});
slide.addText('顶部导航栏', {
  x: 2, y: 3.4,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.rect, {
  x: 1.7, y: 3.8, w: 1.8, h: 2.7,
  fill: { color: 'FFFFFF' },
  line: { color: 'E2E8F0', width: 1 }
});
slide.addText('侧边栏菜单', {
  x: 2.1, y: 4.5,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: '666666'
});

slide.addShape(pres.ShapeType.rect, {
  x: 3.5, y: 3.8, w: 8.3, h: 1.2,
  fill: { color: 'FFFFFF' },
  line: { color: 'E2E8F0', width: 1 }
});
slide.addText('筛选栏', {
  x: 3.8, y: 4.3,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: '666666'
});

slide.addShape(pres.ShapeType.rect, {
  x: 3.5, y: 5, w: 8.3, h: 1.5,
  fill: { color: 'FFFFFF' },
  line: { color: 'E2E8F0', width: 1 }
});
slide.addText('数据列表', {
  x: 3.8, y: 5.5,
  fontSize: 12,
  fontFace: '微软雅黑',
  color: '666666'
});

slide.addText('界面特点', {
  x: 1.5, y: 6.8,
  fontSize: 16,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});
slide.addText([
  { text: '清新简洁的视觉设计', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '蓝色为主色调，专业稳重', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } },
  { text: '响应式布局，适配多端', options: { fontSize: 14, fontFace: '微软雅黑', color: '333333', bullet: { indent: 0.3 } } }
], {
  x: 3.5, y: 6.8, w: 8, h: 1.5,
  margin: [0.5, 0, 0, 0]
});

slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide.addText('总结', {
  x: 1.5, y: 1.2,
  fontSize: 28,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

slide.addText('项目价值', {
  x: 1.5, y: 2.2,
  fontSize: 20,
  fontFace: '微软雅黑',
  color: PRIMARY_COLOR,
  bold: true
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 1.5, y: 3, w: 10.5, h: 0.8,
  fill: { color: PRIMARY_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('统一管理', {
  x: 2.5, y: 3.3,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('集中管理企业各类业务序列配置', {
  x: 5.5, y: 3.3,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 1.5, y: 4.2, w: 10.5, h: 0.8,
  fill: { color: ACCENT_COLOR },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('灵活配置', {
  x: 2.5, y: 4.5,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('支持多种配置项类型，灵活组合', {
  x: 5.5, y: 4.5,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addShape(pres.ShapeType.roundRect, {
  x: 1.5, y: 5.4, w: 10.5, h: 0.8,
  fill: { color: '#FAAD14' },
  rectRadius: 0.1,
  line: { width: 0 }
});
slide.addText('实时预览', {
  x: 2.5, y: 5.7,
  fontSize: 18,
  fontFace: '微软雅黑',
  color: 'FFFFFF',
  bold: true
});
slide.addText('配置即预览，所见即所得', {
  x: 5.5, y: 5.7,
  fontSize: 14,
  fontFace: '微软雅黑',
  color: 'FFFFFF'
});

slide.addText('感谢观看', {
  x: 5.5, y: 6.8,
  fontSize: 24,
  fontFace: '微软雅黑',
  color: PRIMARY_DARK,
  bold: true
});

pres.writeFile({ fileName: '/Users/yang/亚信/skill-test/统一序列配置管理系统汇报.pptx' }).then(() => {
  console.log('PPT生成成功！');
}).catch(err => {
  console.error('PPT生成失败:', err);
});
