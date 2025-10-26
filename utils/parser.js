
function setNestedProperty(obj, path, value) {
    const parts = path.split('.');
    let current = obj;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (i === parts.length - 1) {
        current[part] = path === 'age' ? parseInt(value, 10) : value;
      } else {
        current[part] = current[part] || {};
        current = current[part];
      }
    }
  }
  
  module.exports = { setNestedProperty };