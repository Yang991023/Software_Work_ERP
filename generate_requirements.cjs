const { Document, Paragraph, Table, TableRow, TableCell, HeadingLevel, Packer, AlignmentType, SectionType } = require('docx');
const fs = require('fs');

const doc = new Document({
    sections: [{
        properties: {},
        children: [],
    }],
});

const addParagraph = (options) => {
    doc.addSection({
        properties: {
            type: SectionType.CONTINUOUS,
        },
        children: [new Paragraph(options)],
    });
};

const addTable = (table) => {
    doc.addSection({
        properties: {
            type: SectionType.CONTINUOUS,
        },
        children: [table],
    });
};

addParagraph({
    text: '模板管理需求规格说明书',
    heading: HeadingLevel.HEADING_1,
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
});

addParagraph({
    text: '版本：V1.0',
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
});

addParagraph({
    text: '日期：2026年6月13日',
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
});

addParagraph({
    text: '1. 需求概述',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '1.1 项目背景',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '为满足企业数字化转型需求，提升业务单据处理效率，特开发模板管理系统。该系统提供业务单据模板的配置、设计、发布全生命周期管理能力，支持模板的快速创建、灵活配置和高效复用，旨在减少重复劳动，提高业务处理标准化水平。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '1.2 系统目标',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '本系统主要实现以下目标：',
    spacing: { after: 100 },
});

addParagraph({
    text: '（1）提供模板的全生命周期管理，包括创建、编辑、发布、停用、删除等操作',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（2）支持业务对象配置，定义单据字段的元数据信息',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（3）提供可视化的模板设计界面，支持字段配置和明细表配置',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（4）支持模板版本迭代，基于已有模板创建新版本',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（5）支持序列规则引用，实现编号的自动生成',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '1.3 适用范围',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '本需求规格说明书适用于模板管理系统的产品设计、开发、测试和运维阶段，作为系统实现的依据和验收标准。',
    spacing: { after: 400 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '2. 功能需求',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '2.1 模板管理页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '2.1.1 功能概述',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

addParagraph({
    text: '模板管理页面是系统的主入口，提供模板列表的展示、筛选、搜索和操作功能，支持模板的全生命周期管理。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '2.1.2 页面布局',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const layoutTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '区域', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '功能说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('标题区')] }),
                new TableCell({ children: [new Paragraph('显示"模板管理"标题及功能描述')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('筛选区')] }),
                new TableCell({ children: [new Paragraph('包含模板编号搜索、模板名称搜索、模板归属下拉框、状态下拉框、重置按钮、新增模板按钮')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('列表区')] }),
                new TableCell({ children: [new Paragraph('展示模板编号、模板名称、模板归属、创建人、创建时间、状态、操作列')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('分页区')] }),
                new TableCell({ children: [new Paragraph('显示总记录数、分页导航')] }),
            ],
        }),
    ],
});
addTable(layoutTable);

addParagraph({
    text: '2.1.3 筛选功能',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const filterTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '筛选条件', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '类型', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板编号')] }),
                new TableCell({ children: [new Paragraph('模糊搜索')] }),
                new TableCell({ children: [new Paragraph('支持按模板编号进行模糊匹配搜索')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板名称')] }),
                new TableCell({ children: [new Paragraph('模糊搜索')] }),
                new TableCell({ children: [new Paragraph('支持按模板名称进行模糊匹配搜索')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板归属')] }),
                new TableCell({ children: [new Paragraph('下拉选择')] }),
                new TableCell({ children: [new Paragraph('包含系统管理、基础数据服务、开发中心、应付核算、采购订单、成本核算、子分类账、总账中心服务、工程、资产、收入、结算、应收、指挥调度、运维运营')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('状态')] }),
                new TableCell({ children: [new Paragraph('下拉选择')] }),
                new TableCell({ children: [new Paragraph('包含全部、草稿、审批中、已启用、停用')] }),
            ],
        }),
    ],
});
addTable(filterTable);

addParagraph({
    text: '2.1.4 列表展示',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const listTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '列名', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板编号')] }),
                new TableCell({ children: [new Paragraph('模板的唯一标识编码')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板名称')] }),
                new TableCell({ children: [new Paragraph('模板的显示名称')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板归属')] }),
                new TableCell({ children: [new Paragraph('模板所属业务模块')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('创建人')] }),
                new TableCell({ children: [new Paragraph('模板创建者姓名')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('创建时间')] }),
                new TableCell({ children: [new Paragraph('模板创建日期和时间')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('状态')] }),
                new TableCell({ children: [new Paragraph('模板当前状态：草稿、审批中、已启用、停用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('操作')] }),
                new TableCell({ children: [new Paragraph('提供编辑、发布、审批通过、启用、停用、删除等操作按钮')] }),
            ],
        }),
    ],
});
addTable(listTable);

addParagraph({
    text: '2.1.5 操作按钮规则',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const actionTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '当前状态', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '可用操作', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('草稿')] }),
                new TableCell({ children: [new Paragraph('编辑、发布、删除')] }),
                new TableCell({ children: [new Paragraph('可编辑模板内容，发布后进入审批流程，可删除')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('审批中')] }),
                new TableCell({ children: [new Paragraph('编辑、审批通过、删除')] }),
                new TableCell({ children: [new Paragraph('审批人员可审批通过，通过后变为已启用状态')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('已启用')] }),
                new TableCell({ children: [new Paragraph('停用')] }),
                new TableCell({ children: [new Paragraph('已启用的模板不可编辑和删除，需先停用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('停用')] }),
                new TableCell({ children: [new Paragraph('编辑、启用、删除')] }),
                new TableCell({ children: [new Paragraph('可重新编辑和启用，也可删除')] }),
            ],
        }),
    ],
});
addTable(actionTable);

addParagraph({
    text: '2.2 新建模板页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 200 },
});

addParagraph({
    text: '2.2.1 功能概述',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

addParagraph({
    text: '新建模板页面提供模板的可视化设计功能，支持业务对象选择、字段配置、明细表配置和序列规则引用，是模板创建的核心界面。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '2.2.2 页面布局',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const designLayoutTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '区域', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '功能说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('顶部导航')] }),
                new TableCell({ children: [new Paragraph('包含返回按钮、页面标题')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('基本信息区')] }),
                new TableCell({ children: [new Paragraph('业务对象选择、模板名称输入、模板归属选择、模板备注、序列规则引用、基于模板迭代')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段配置区')] }),
                new TableCell({ children: [new Paragraph('展示业务对象字段列表，支持字段选择、默认值配置、填写格式设置')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('明细表配置区')] }),
                new TableCell({ children: [new Paragraph('支持添加多个明细表，每个明细表可配置字段和明细行')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('底部操作')] }),
                new TableCell({ children: [new Paragraph('包含暂存和提交按钮')] }),
            ],
        }),
    ],
});
addTable(designLayoutTable);

addParagraph({
    text: '2.2.3 基本信息配置',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const basicInfoTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '配置项', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '类型', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('业务对象')] }),
                new TableCell({ children: [new Paragraph('下拉选择')] }),
                new TableCell({ children: [new Paragraph('选择要创建模板的业务对象，如项目申请单、采购申请单等')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板名称')] }),
                new TableCell({ children: [new Paragraph('文本输入')] }),
                new TableCell({ children: [new Paragraph('模板的显示名称，必填项')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板归属')] }),
                new TableCell({ children: [new Paragraph('下拉选择')] }),
                new TableCell({ children: [new Paragraph('选择模板所属业务模块')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板备注')] }),
                new TableCell({ children: [new Paragraph('多行文本')] }),
                new TableCell({ children: [new Paragraph('模板的描述信息，选填')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('序列规则引用')] }),
                new TableCell({ children: [new Paragraph('下拉选择')] }),
                new TableCell({ children: [new Paragraph('选择是否引用统一序列生成器规则，用于自动生成编号')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('基于模板迭代')] }),
                new TableCell({ children: [new Paragraph('按钮触发')] }),
                new TableCell({ children: [new Paragraph('选择已有的模板作为基础，继承其配置信息进行修改')] }),
            ],
        }),
    ],
});
addTable(basicInfoTable);

addParagraph({
    text: '2.2.4 字段配置',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

addParagraph({
    text: '字段配置区展示当前业务对象的所有字段，支持以下操作：',
    spacing: { after: 150 },
    indent: { firstLine: 720 },
});

const fieldConfigTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '操作', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段选择')] }),
                new TableCell({ children: [new Paragraph('通过复选框选择要包含在模板中的字段，必填字段自动选中且不可取消')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('新增字段')] }),
                new TableCell({ children: [new Paragraph('点击"新增字段"按钮，从业务对象中选择未添加的字段')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('删除字段')] }),
                new TableCell({ children: [new Paragraph('非必填字段可删除，点击删除按钮移除')] }),
            ],
        }),
    ],
});
addTable(fieldConfigTable);

addParagraph({
    text: '2.2.5 字段配置项说明',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const fieldItemTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '配置项', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段名称')] }),
                new TableCell({ children: [new Paragraph('字段的显示名称')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('控件类型')] }),
                new TableCell({ children: [new Paragraph('字段的输入控件类型：文本框、数字输入框、下拉框、日期选择器、搜索选择框、复选框')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('是否必填')] }),
                new TableCell({ children: [new Paragraph('标识字段是否为必填项，来自业务对象配置')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('是否自动填写')] }),
                new TableCell({ children: [new Paragraph('标识字段是否需要自动填写')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('默认值')] }),
                new TableCell({ children: [new Paragraph('字段的默认值，根据控件类型有不同的填写格式')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('填写格式')] }),
                new TableCell({ children: [new Paragraph('字段的填写格式要求，如日期格式、数字精度等')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段示例')] }),
                new TableCell({ children: [new Paragraph('字段的输入示例，帮助用户理解填写要求')] }),
            ],
        }),
    ],
});
addTable(fieldItemTable);

addParagraph({
    text: '2.2.6 明细表配置',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

addParagraph({
    text: '明细表配置支持以下功能：',
    spacing: { after: 150 },
    indent: { firstLine: 720 },
});

const detailTableConfig = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '功能', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('添加明细表')] }),
                new TableCell({ children: [new Paragraph('点击"添加明细表"按钮，创建新的明细表，可自定义名称')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('添加字段')] }),
                new TableCell({ children: [new Paragraph('点击明细表的"添加字段"按钮，从业务对象字段中选择')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('新增明细行')] }),
                new TableCell({ children: [new Paragraph('点击"新增明细行"按钮，添加新的数据行')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('删除明细表')] }),
                new TableCell({ children: [new Paragraph('点击删除按钮，删除整个明细表')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('序列规则引用')] }),
                new TableCell({ children: [new Paragraph('每个明细表可独立配置是否引用序列规则')] }),
            ],
        }),
    ],
});
addTable(detailTableConfig);

addParagraph({
    text: '2.3 业务对象配置页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 200 },
});

addParagraph({
    text: '2.3.1 功能概述',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

addParagraph({
    text: '业务对象配置页面提供业务对象及其字段的元数据配置功能，是模板设计的基础配置界面。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '2.3.2 页面布局',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const configLayoutTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '区域', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '功能说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('左侧业务对象列表')] }),
                new TableCell({ children: [new Paragraph('展示所有业务对象，支持搜索')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('右侧字段配置区')] }),
                new TableCell({ children: [new Paragraph('展示选中业务对象的字段列表和操作')] }),
            ],
        }),
    ],
});
addTable(configLayoutTable);

addParagraph({
    text: '2.3.3 业务对象管理',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const boManageTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '操作', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('新增')] }),
                new TableCell({ children: [new Paragraph('点击"新增业务对象"按钮，填写业务对象编码、名称和版本号')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('选择')] }),
                new TableCell({ children: [new Paragraph('点击业务对象卡片，在右侧展示其字段配置')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('删除')] }),
                new TableCell({ children: [new Paragraph('点击删除按钮，删除整个业务对象及所有字段配置')] }),
            ],
        }),
    ],
});
addTable(boManageTable);

addParagraph({
    text: '2.3.4 字段列表展示',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const boFieldListTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '列名', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段名称')] }),
                new TableCell({ children: [new Paragraph('字段的显示名称')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段编码')] }),
                new TableCell({ children: [new Paragraph('字段的唯一标识')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('控件类型')] }),
                new TableCell({ children: [new Paragraph('字段的输入控件类型')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('数据类型')] }),
                new TableCell({ children: [new Paragraph('字段的数据类型：字符串、数字、日期、布尔值、引用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('是否必填')] }),
                new TableCell({ children: [new Paragraph('标识字段是否为必填项')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('操作')] }),
                new TableCell({ children: [new Paragraph('编辑和删除按钮')] }),
            ],
        }),
    ],
});
addTable(boFieldListTable);

addParagraph({
    text: '2.3.5 字段新增/编辑',
    heading: HeadingLevel.HEADING_4,
    spacing: { after: 150 },
});

const boFieldEditTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '配置项', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段编码')] }),
                new TableCell({ children: [new Paragraph('字段的唯一标识，新增时填写，编辑时不可修改')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字段名称')] }),
                new TableCell({ children: [new Paragraph('字段的显示名称')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('控件类型')] }),
                new TableCell({ children: [new Paragraph('选择字段的输入控件类型')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('数据类型')] }),
                new TableCell({ children: [new Paragraph('选择字段的数据类型')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('是否必填')] }),
                new TableCell({ children: [new Paragraph('设置字段是否为必填项')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('字典组编码')] }),
                new TableCell({ children: [new Paragraph('下拉框类型字段可输入字典组编码引用字典数据')] }),
            ],
        }),
    ],
});
addTable(boFieldEditTable);

addParagraph({
    text: '3. 流程逻辑',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '3.1 模板创建流程',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '开始 → 进入新建模板页面 → 选择业务对象 → 配置基本信息 → 配置字段 → 配置明细表 → 暂存/提交 → 结束',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '3.2 模板状态流转',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const statusFlowTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '当前状态', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '触发操作', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '目标状态', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('草稿')] }),
                new TableCell({ children: [new Paragraph('点击"发布"按钮')] }),
                new TableCell({ children: [new Paragraph('审批中')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('审批中')] }),
                new TableCell({ children: [new Paragraph('审批人员点击"审批通过"')] }),
                new TableCell({ children: [new Paragraph('已启用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('已启用')] }),
                new TableCell({ children: [new Paragraph('点击"停用"按钮')] }),
                new TableCell({ children: [new Paragraph('停用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('停用')] }),
                new TableCell({ children: [new Paragraph('点击"启用"按钮')] }),
                new TableCell({ children: [new Paragraph('已启用')] }),
            ],
        }),
    ],
});
addTable(statusFlowTable);

addParagraph({
    text: '3.3 模板迭代流程',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '进入新建模板页面 → 点击"基于模板迭代" → 选择基础模板 → 系统带入模板配置 → 进行修改 → 暂存/提交',
    spacing: { after: 400 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '4. 数据字典',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '4.1 模板状态',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const templateStatusTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '状态编码', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '状态名称', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('draft')] }),
                new TableCell({ children: [new Paragraph('草稿')] }),
                new TableCell({ children: [new Paragraph('模板创建后未发布的状态')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('in_approval')] }),
                new TableCell({ children: [new Paragraph('审批中')] }),
                new TableCell({ children: [new Paragraph('模板已提交审批，等待审批结果')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('enabled')] }),
                new TableCell({ children: [new Paragraph('已启用')] }),
                new TableCell({ children: [new Paragraph('模板已通过审批，可正常使用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('disabled')] }),
                new TableCell({ children: [new Paragraph('停用')] }),
                new TableCell({ children: [new Paragraph('模板已停用，不可使用')] }),
            ],
        }),
    ],
});
addTable(templateStatusTable);

addParagraph({
    text: '4.2 控件类型',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const controlTypeTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '控件编码', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '控件名称', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('text')] }),
                new TableCell({ children: [new Paragraph('文本框')] }),
                new TableCell({ children: [new Paragraph('用于输入文本内容')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('number')] }),
                new TableCell({ children: [new Paragraph('数字输入框')] }),
                new TableCell({ children: [new Paragraph('用于输入数字')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('select')] }),
                new TableCell({ children: [new Paragraph('下拉框')] }),
                new TableCell({ children: [new Paragraph('用于从选项列表中选择')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('date')] }),
                new TableCell({ children: [new Paragraph('日期选择器')] }),
                new TableCell({ children: [new Paragraph('用于选择日期')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('search')] }),
                new TableCell({ children: [new Paragraph('搜索选择框')] }),
                new TableCell({ children: [new Paragraph('支持搜索的选择框')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('boolean')] }),
                new TableCell({ children: [new Paragraph('复选框')] }),
                new TableCell({ children: [new Paragraph('用于选择是/否')] }),
            ],
        }),
    ],
});
addTable(controlTypeTable);

addParagraph({
    text: '4.3 模板归属',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const ownerTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '归属编码', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '归属名称', bold: true })],
                }),
            ],
        }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('system_management')] }), new TableCell({ children: [new Paragraph('系统管理')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('basic_data_service')] }), new TableCell({ children: [new Paragraph('基础数据服务')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('development_center')] }), new TableCell({ children: [new Paragraph('开发中心')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('accounts_payable')] }), new TableCell({ children: [new Paragraph('应付核算')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('purchase_order')] }), new TableCell({ children: [new Paragraph('采购订单')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('cost_accounting')] }), new TableCell({ children: [new Paragraph('成本核算')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('sub_ledger')] }), new TableCell({ children: [new Paragraph('子分类账')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('general_ledger')] }), new TableCell({ children: [new Paragraph('总账中心服务')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('engineering')] }), new TableCell({ children: [new Paragraph('工程')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('asset')] }), new TableCell({ children: [new Paragraph('资产')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('revenue')] }), new TableCell({ children: [new Paragraph('收入')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('settlement')] }), new TableCell({ children: [new Paragraph('结算')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('accounts_receivable')] }), new TableCell({ children: [new Paragraph('应收')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('command_dispatch')] }), new TableCell({ children: [new Paragraph('指挥调度')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('operations')] }), new TableCell({ children: [new Paragraph('运维运营')] })] }),
    ],
});
addTable(ownerTable);

addParagraph({
    text: '5. 界面原型说明',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '5.1 模板管理页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '页面URL：/template/list',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '功能说明：模板管理主界面，提供模板列表展示、筛选、搜索和操作功能。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '5.2 新建模板页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '页面URL：/template/design',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '功能说明：模板设计界面，支持业务对象选择、字段配置、明细表配置和序列规则引用。',
    spacing: { after: 200 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '5.3 业务对象配置页面',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '页面URL：/template/config',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '功能说明：业务对象元数据配置界面，支持业务对象和字段的增删改查操作。',
    spacing: { after: 400 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '6. 接口说明',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '6.1 统一序列生成器接口',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const sequenceApiTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '接口名称', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '功能说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('获取序列规则列表')] }),
                new TableCell({ children: [new Paragraph('获取系统中所有可用的序列规则，供模板设计时选择引用')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('生成序列号')] }),
                new TableCell({ children: [new Paragraph('根据指定的序列规则生成唯一的序列号')] }),
            ],
        }),
    ],
});
addTable(sequenceApiTable);

addParagraph({
    text: '6.2 字典服务接口',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const dictApiTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '接口名称', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '功能说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('获取字典组')] }),
                new TableCell({ children: [new Paragraph('根据字典组编码获取字典的所有子项，供下拉框字段引用')] }),
            ],
        }),
    ],
});
addTable(dictApiTable);

addParagraph({
    text: '7. 安全性需求',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '7.1 权限控制',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '系统需实现基于角色的权限控制（RBAC），不同角色具有不同的操作权限：',
    spacing: { after: 150 },
    indent: { firstLine: 720 },
});

const roleTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '角色', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '权限说明', bold: true })],
                }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('管理员')] }),
                new TableCell({ children: [new Paragraph('具有所有功能的操作权限，包括业务对象配置')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('模板设计员')] }),
                new TableCell({ children: [new Paragraph('可创建、编辑、删除模板，可配置字段和明细表')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('审批人员')] }),
                new TableCell({ children: [new Paragraph('可对提交审批的模板进行审批操作')] }),
            ],
        }),
        new TableRow({
            children: [
                new TableCell({ children: [new Paragraph('普通用户')] }),
                new TableCell({ children: [new Paragraph('仅可查看模板列表，无修改权限')] }),
            ],
        }),
    ],
});
addTable(roleTable);

addParagraph({
    text: '7.2 数据验证',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '系统需实现严格的数据验证机制，包括：',
    spacing: { after: 150 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（1）必填字段验证：确保关键信息不缺失',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（2）数据格式验证：确保数据符合预期格式',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（3）唯一性验证：确保模板编号、字段编码等唯一标识不重复',
    spacing: { after: 100 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '（4）权限验证：确保用户只能操作其权限范围内的数据',
    spacing: { after: 400 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '8. 性能需求',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '8.1 响应时间',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const performanceTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '操作类型', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '响应时间要求', bold: true })],
                }),
            ],
        }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('页面加载')] }), new TableCell({ children: [new Paragraph('≤ 2 秒')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('数据查询')] }), new TableCell({ children: [new Paragraph('≤ 1 秒')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('表单提交')] }), new TableCell({ children: [new Paragraph('≤ 1.5 秒')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('弹窗打开')] }), new TableCell({ children: [new Paragraph('≤ 0.5 秒')] })] }),
    ],
});
addTable(performanceTable);

addParagraph({
    text: '8.2 并发处理',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

addParagraph({
    text: '系统需支持至少50个并发用户同时操作，且在高并发情况下保持响应时间在可接受范围内。',
    spacing: { after: 400 },
    indent: { firstLine: 720 },
});

addParagraph({
    text: '9. 附录',
    heading: HeadingLevel.HEADING_2,
    spacing: { after: 200 },
});

addParagraph({
    text: '9.1 术语定义',
    heading: HeadingLevel.HEADING_3,
    spacing: { after: 150 },
});

const termTable = new Table({
    rows: [
        new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ text: '术语', bold: true })],
                }),
                new TableCell({
                    children: [new Paragraph({ text: '定义', bold: true })],
                }),
            ],
        }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('业务对象')] }), new TableCell({ children: [new Paragraph('指系统中定义的业务单据类型，如项目申请单、采购申请单等')] })] }),
        new TableRow({ children: [new TableCell({ children: [new Paragraph('模板')] }), new TableCell({ children: [new Paragraph('基于业务对象创建的单据配置模板，包含字段默认值、格式等信息')] })] }),
    ],
});
addTable(termTable);

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync('/Users/yang/亚信/skill-test/模板管理需求规格说明书.docx', buffer);
    console.log('文档已生成：模板管理需求规格说明书.docx');
});