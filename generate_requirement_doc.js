const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType } = require('docx');
const fs = require('fs');

const doc = new Document({
  styles: {
    default: { document: { run: { font: "SimSun", size: 24 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 44, bold: true, color: "000000", font: "SimHei" },
        paragraph: { spacing: { before: 400, after: 200 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: "2E5090", font: "SimHei" },
        paragraph: { spacing: { before: 300, after: 200 } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: "2E5090", font: "SimHei" },
        paragraph: { spacing: { before: 240, after: 160 } } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, color: "333333", font: "SimHei" },
        paragraph: { spacing: { before: 200, after: 120 } } }
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("统一序列配置管理系统")] }),
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("需求规格说明书")] }),
      
      new Paragraph({ spacing: { before: 600 }, children: [new TextRun("")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. 引言")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 编写目的")] }),
      new Paragraph({ children: [new TextRun("本文档详细描述了统一序列配置管理系统的功能需求，为系统开发、测试及验收提供依据。")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2 项目背景")] }),
      new Paragraph({ children: [new TextRun("统一序列配置管理系统是新一代财务ERP核心系统的重要组成部分，用于管理和配置各类业务序列的生成规则，为企业提供统一、灵活的序列生成能力。")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.3 术语定义")] }),
      new Table({
        columnWidths: [2400, 6600],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "术语", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "定义", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("序列配置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("定义业务单据编号生成规则的配置项")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("配置项")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("组成序列的各个元素，如常量、日期、自增序号等")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("连接符")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("配置项之间的分隔符号")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. 系统概述")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 系统目标")] }),
      new Paragraph({ children: [new TextRun("• 提供统一的序列配置管理界面")] }),
      new Paragraph({ children: [new TextRun("• 支持灵活的序列生成规则配置")] }),
      new Paragraph({ children: [new TextRun("• 实现序列配置的增删改查功能")] }),
      new Paragraph({ children: [new TextRun("• 支持配置项的灵活组合与排序")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 系统架构")] }),
      new Paragraph({ children: [new TextRun("系统采用B/S架构，前端使用Vue3 + HTML5技术栈，界面风格清新简洁，以蓝色为主色调。")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. 功能需求")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 菜单结构")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.1.1 顶部一级菜单")] }),
      new Table({
        columnWidths: [1500, 2500, 5000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "序号", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "菜单名称", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("1")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("工作台")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统工作台入口")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("2")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("开发中心")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("开发相关功能")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("3")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("当前模块（默认选中）")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.1.2 左侧二级菜单")] }),
      new Table({
        columnWidths: [2500, 2500, 4000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "模块", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "子菜单", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("用户管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("用户信息管理")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("角色管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("角色权限配置")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("菜单管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统菜单配置")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("API管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("API接口管理")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("数据资源管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("数据资源配置")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("权限管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("资源关联管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("资源关系管理")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统设置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统配置管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统参数配置")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统设置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("字典管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("数据字典管理")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统设置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("响应码管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("响应码配置")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统设置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("统一序列配置")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("当前功能模块（选中状态）")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 主界面功能")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.1 页面布局")] }),
      new Paragraph({ children: [new TextRun("页面采用经典的三栏布局：")] }),
      new Paragraph({ children: [new TextRun("• 顶部导航栏：显示系统Logo、一级菜单、用户信息")] }),
      new Paragraph({ children: [new TextRun("• 左侧边栏：显示二级菜单树形结构")] }),
      new Paragraph({ children: [new TextRun("• 主内容区：显示筛选栏、数据列表")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.2 筛选栏")] }),
      new Table({
        columnWidths: [2500, 2500, 4000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "字段", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "类型", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("配置编码")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本输入")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("支持模糊匹配查询")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("归属应用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("下拉框")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("包含8个选项：基础底座、基础数据管理、通用、采购订单、成本核算、应付核算、子分类账、总账")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("层级")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("下拉框")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("选项：全部/全局/特定")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.3 操作按钮")] }),
      new Paragraph({ children: [new TextRun("• 查询按钮：根据筛选条件查询数据")] }),
      new Paragraph({ children: [new TextRun("• 重置按钮：清空筛选条件")] }),
      new Paragraph({ children: [new TextRun("• 新增配置按钮：打开新增弹窗")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.2.4 数据列表")] }),
      new Table({
        columnWidths: [2000, 2000, 1500, 2500, 2000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "字段", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "类型", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "必填", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "示例", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("编码")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("配置项唯一标识")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("SEQ_ORDER")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("归属应用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("所属业务应用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("采购订单")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("层级")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("全局/特定")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("全局")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("序列示例")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("否")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("根据配置生成的示例")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("ORD20250101000001")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("操作")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("按钮组")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("-")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("编辑、删除")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("-")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 新增/编辑弹窗")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.3.1 弹窗布局")] }),
      new Paragraph({ children: [new TextRun("弹窗采用总-分结构布局：")] }),
      new Paragraph({ children: [new TextRun("• 总信息区域：配置编码、归属应用、层级、层级值、连接符、是否启用、序列预览")] }),
      new Paragraph({ children: [new TextRun("• 配置项区域：动态配置项列表")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.3.2 基本信息字段")] }),
      new Table({
        columnWidths: [2000, 2000, 1500, 3500],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "字段", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "类型", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "必填", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("配置编码")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本输入")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("唯一标识，例如：SEQ_ORDER")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("归属应用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("下拉框")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("8个应用选项")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("层级")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("下拉框")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("是")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("全局/特定")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("层级值")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("文本输入")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("条件")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("层级为特定时必填")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("连接符")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("下拉框")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("否")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("无/-/. 三种选项")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("是否启用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("开关")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("否")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("默认启用")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("序列预览")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("只读")] })] }),
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("-")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("根据配置实时生成的预览")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.3.3 配置项类型")] }),
      new Table({
        columnWidths: [2000, 3000, 4000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "类型", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "参数说明", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "示例", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("常量")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("可自定义文本值")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("ORD、USER")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("自增")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("设置序号位数（1-20位）")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("000001、00000001")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("变量")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("参数传递名称")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("{dept}、{user}")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("日期")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("格式选择")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYYMMDD、YY、YYYYMMDDHH")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("UUID")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("自动生成")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3.3.4 日期格式选项")] }),
      new Table({
        columnWidths: [3000, 3000, 3000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "格式", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "示例", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYY")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("4位年份")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("2025")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YY")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("2位年份")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("25")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYYMM")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("年月")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("202501")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYYMMDD")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("年月日")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("20250101")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYYMMDDHH")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("年月日时")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("2025010114")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("YYYYMMDDHHmm")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("年月日时分")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("202501011430")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. 业务规则")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 序列生成规则")] }),
      new Paragraph({ children: [new TextRun("序列由多个配置项按排序顺序组合而成，配置项之间使用统一的连接符分隔。")] }),
      new Paragraph({ children: [new TextRun("示例：ORD-20250101-000001")] }),
      new Paragraph({ children: [new TextRun("• ORD：常量")] }),
      new Paragraph({ children: [new TextRun("• 20250101：日期（YYYYMMDD格式）")] }),
      new Paragraph({ children: [new TextRun("• 000001：6位自增序号")] }),
      new Paragraph({ children: [new TextRun("• -：连接符")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 层级规则")] }),
      new Table({
        columnWidths: [2000, 7000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "层级", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("全局")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("全局通用配置，无需指定层级值，适用于所有场景")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("特定")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("特定场景配置，必须指定层级值，仅适用于特定业务场景")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 数据校验规则")] }),
      new Paragraph({ children: [new TextRun("• 配置编码：必填，唯一，支持字母、数字、下划线")] }),
      new Paragraph({ children: [new TextRun("• 归属应用：必填，必须从下拉选项中选择")] }),
      new Paragraph({ children: [new TextRun("• 层级：必填，选择全局或特定")] }),
      new Paragraph({ children: [new TextRun("• 层级值：当层级为特定时必填")] }),
      new Paragraph({ children: [new TextRun("• 配置项：至少添加一个配置项")] }),
      new Paragraph({ children: [new TextRun("• 自增位数：1-20位整数")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. 界面设计规范")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 色彩规范")] }),
      new Table({
        columnWidths: [2500, 2500, 4000],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "用途", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "色值", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("主色调")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("#4A90D9")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("按钮、选中状态、图标")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("顶部导航")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("#1E40AF ~ #3B82F6")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("渐变蓝色")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("成功色")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("#52C41A")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("新增按钮")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("警告色")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("#FAAD14")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("特定层级标识")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun("危险色")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("#FF4D4F")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("删除按钮")] })] })
          ]})
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 布局规范")] }),
      new Paragraph({ children: [new TextRun("• 顶部导航栏高度：56px")] }),
      new Paragraph({ children: [new TextRun("• 左侧边栏宽度：220px")] }),
      new Paragraph({ children: [new TextRun("• 内容区域：自适应剩余宽度")] }),
      new Paragraph({ children: [new TextRun("• 卡片圆角：8px")] }),
      new Paragraph({ children: [new TextRun("• 按钮圆角：6px")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. 非功能需求")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1 性能需求")] }),
      new Paragraph({ children: [new TextRun("• 页面加载时间：≤ 2秒")] }),
      new Paragraph({ children: [new TextRun("• 数据查询响应时间：≤ 1秒")] }),
      new Paragraph({ children: [new TextRun("• 支持数据分页，每页默认10条")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2 兼容性需求")] }),
      new Paragraph({ children: [new TextRun("• 支持Chrome、Firefox、Safari、Edge等主流浏览器")] }),
      new Paragraph({ children: [new TextRun("• 支持响应式布局，适配不同屏幕尺寸")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.3 安全需求")] }),
      new Paragraph({ children: [new TextRun("• 用户身份认证")] }),
      new Paragraph({ children: [new TextRun("• 操作权限控制")] }),
      new Paragraph({ children: [new TextRun("• 数据输入校验")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. 附录")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 归属应用清单")] }),
      new Table({
        columnWidths: [1500, 3000, 4500],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "序号", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "应用名称", bold: true })] })] }),
            new TableCell({ shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "说明", bold: true })] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("1")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("基础底座")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("系统基础模块")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("2")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("基础数据管理")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("基础数据维护")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("3")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("通用")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("通用功能")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("4")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("采购订单")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("采购业务")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("5")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("成本核算")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("成本计算")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("6")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("应付核算")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("应付业务")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("7")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("子分类账")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("子分类账管理")] })] })
          ]}),
          new TableRow({ children: [
            new TableCell({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("8")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("总账")] })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun("总账管理")] })] })
          ]})
        ]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/Users/yang/亚信/skill-test/统一序列配置管理系统需求规格说明书.docx", buffer);
  console.log("需求规格说明书已生成：统一序列配置管理系统需求规格说明书.docx");
}).catch(err => {
  console.error("生成文档时出错:", err);
});
