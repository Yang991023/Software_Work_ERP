import xml.etree.ElementTree as ET

# 定义命名空间
namespaces = {
    'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
}

def extract_text_from_xml(xml_path):
    tree = ET.parse(xml_path)
    root = tree.getroot()
    
    # 提取所有文本内容
    text_content = []
    
    # 遍历所有w:t元素
    for text_elem in root.findall('.//w:t', namespaces):
        if text_elem.text:
            text_content.append(text_elem.text)
    
    return '\n'.join(text_content)

if __name__ == "__main__":
    xml_path = "/Users/yang/亚信/skill-test/unpacked_docx/word/document.xml"
    text = extract_text_from_xml(xml_path)
    
    # 保存提取的文本到文件
    output_path = "/Users/yang/亚信/skill-test/报表管理需求书文本.txt"
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(text)
    
    print(f"Text extracted to: {output_path}")
    print("\nFirst 1000 characters:")
    print(text[:1000])
